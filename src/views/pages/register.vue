<template>
  <div class="register-box main-box">
    <nav
      class="aui-navbar"
      :class="`aui-navbar--${$store.state.navbarLayoutType}`"
    >
      <div class="main-width title">{{ $t("brand.lg") }}</div>
    </nav>
    <div class="main-width register-main-box">
      <p class="rebox-tit">注册账号</p>
      <el-form
          :model="dataForm"
          :rules="rules"
          ref="dataForm"
          label-width="150px"
          class="demo-ruleForm"
          @keyup.enter.native="submitForm()"
      >
        <el-form-item prop="regionId" label="所属地区">
          <region-treeselect clearable @change="onchange" />
        </el-form-item>
        <el-form-item prop="frontUserType" label="用户类型">
            <ren-select v-if="inited" v-model="dataForm.frontUserType" @change="changeUserType" placeholder="用户类型" dict-type="front_user_type" clearable style="width: 100%"/>
        </el-form-item>
        <el-form-item label="姓名" prop="realName" v-if="isFarmer">
          <el-input v-model="dataForm.realName" placeholder="姓名" maxlength="20"></el-input>
        </el-form-item>
        <el-form-item label="证件类型" prop="cardType" v-if="isFarmer">
          <ren-select v-if="inited" v-model="dataForm.cardType" placeholder="证件类型" dict-type="card_type" clearable style="width: 100%"/>
        </el-form-item>
        <el-form-item label="证件号码" prop="cardNo" v-if="isFarmer">
          <el-input v-model="dataForm.cardNo" placeholder="证件号码" maxlength="18"></el-input>
        </el-form-item>

        <el-form-item label="经营主体全称" prop="realName" v-if="!isFarmer">
          <el-input v-model="dataForm.realName" placeholder="经营主体全称" maxlength="20"></el-input>
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="cardNo" v-if="!isFarmer">
          <el-input v-model="dataForm.cardNo" placeholder="统一社会信用代码" maxlength="18"></el-input>
        </el-form-item>
        <el-form-item label="联系人" prop="contacts" v-if="!isFarmer">
          <el-input v-model="dataForm.contacts" placeholder="联系人" maxlength="50"></el-input>
        </el-form-item>
        <el-form-item label="联系电话" prop="mobile">
          <el-input v-model="dataForm.mobile" placeholder="联系电话" maxlength="11"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="dataForm.password" placeholder="密码" maxlength="20" type="password"></el-input>
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="dataForm.confirmPassword" placeholder="确认密码" maxlength="20" type="password"></el-input>
        </el-form-item>
        <el-form-item style="text-align: center">
          <el-button type="primary" @click="submitForm()">提交</el-button>
          <el-button type="primary" @click="cancelForm()">返回</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import debounce from "lodash/debounce";
import Cookies from "js-cookie";
import { isIdCard, isMobile,isSocialCode } from '@/utils/validate'
import http from "@/utils/request";
export default {
  data() {
    return {
      inited: false,
      isFarmer:true,
      dataForm:{
        id: '',
        username: '',
        password: '',
        confirmPassword: '',
        realName: '',
        mobile: '',
        status: 1,
        regionId: null,
        regionName:null,
        userType:'2',
        frontUserType:'',
        cardType:'',
        cardNo:'',
        contacts:''
      },
    };
  },
  methods: {
    //初始化信息
    init () {
      localStorage.setItem("userRegionId", "13")
      this.getDictList();
    },
    getDictList(){
      // 获取字典列表, 添加并全局变量保存
      return this.$http.get('/sys/dict/type/all').then(({ data: res }) => {
        if (res.code !== 0) {
          return
        }
        window.SITE_CONFIG['dictList'] = res.data
        this.inited = true;
      }).catch(() => {})
    },
    //行政区域树
    onchange({regionId, regionName}) {
      this.dataForm.regionId = regionId;
      this.dataForm.regionName = regionName;
    },
    // 表单提交
    submitForm: debounce(function () {
      this.$refs.dataForm.validate((valid) => {
        if (!valid) {
          return false
        }
        this.dataForm.username = this.dataForm.mobile;
        this.$http.post('/sys/user/front/save', this.dataForm).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          this.$message({
            message: this.$t('prompt.success'),
            type: 'success',
            duration: 1000,
            onClose: () => {
              this.$router.replace({ name: 'login' })
            }
          })
        }).catch(() => {})
      })
    }, 1000, { leading: true, trailing: false }),
    //返回到登录页面：
    cancelForm(){
      this.$router.replace({ name: 'login' })
    },
    //切换用户类型
    changeUserType() {
      let userType = this.dataForm.frontUserType;
      if (userType == 1) {
        this.isFarmer = true;
      } else {
        this.isFarmer = false;
      }
    }
  },
  components: {
  },
  created() {
    this.init();
  },
  computed:{
    rules() {
      //电话校验
      const checkContactTel = (rule, value, callback) => {
        if (!this.$isMobile(value)) {
          callback(new Error('手机号码填写有误，请重新填写'));
        }
        callback();
      }
      //身份证校验
      const checkIdCard = (rule, value, callback) => {
        if (this.dataForm.cardType==1 && !this.$isIdCard(value)) {
          callback(new Error('身份证号填写有误，请重新填写'));
        }
        callback();
      }
      const validatePassword = (rule, value, callback) => {
        if (!/\S/.test(value)) {
          return callback(new Error('密码不能为空'))
        }
        callback()
      }
      const validateConfirmPassword = (rule, value, callback) => {
        if (!/\S/.test(value)) {
          return callback(new Error('确认密码不能为空'))
        }
        if (this.dataForm.password !== value) {
          return callback(new Error('两次密码不一致'))
        }
        callback()
      }
      return{
        regionId:[
          { required: true, message: "请选择地区", trigger: "change" },
        ],
        frontUserType: [
          { required: true, message: "请选择用户类型", trigger: "blur" },
          { required: true, message: "请选择用户类型", trigger: "change" },
        ],
        realName: [
          { required: true, message: "必填项不能为空", trigger: "blur" },
        ],
        cardType: [
          { required: true, message: "请选择用户类型", trigger: "blur" },
          { required: true, message: "请选择用户类型", trigger: "change" },
        ],
        cardNo: [
          { required: true, message: "必填项不能为空", trigger: "blur" },
          { validator: checkIdCard ,trigger: 'blur' }
        ],
        contacts: [
          { required: true, message: "必填项不能为空", trigger: "blur" },
        ],
        mobile: [
          { required: true, message: "必填项不能为空", trigger: "blur" },
          { validator: checkContactTel ,trigger: 'blur' }
        ],
        password: [
          { required: true, message: "必填项不能为空", trigger: "blur" },
          { validator: validatePassword, trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: "必填项不能为空", trigger: "blur" },
          { validator: validateConfirmPassword, trigger: 'blur' }
        ],
      }

    },
  }
};
</script>
<style scoped>
p {
  margin:0;
}
.main-box {
  width: 100%;
  height: 100vh;
  background-color: #fcfcfc;
}
.main-width {
  width: 1200px;
  margin: 0 auto;
}
.title {
  font-size: 24px;
  font-family: SourceHanSansCN-Bold, SourceHanSansCN;
  font-weight: bold;
  color: #ffffff;
  line-height: 50px;
  letter-spacing: 1px;
}
.register-main-box {
  width: 540px;
  padding: 46px 60px 53px 0;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #ffffff;
  box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
  border-radius: 9px;
}
.rebox-tit {
  font-size: 24px;
  font-family: SourceHanSansCN-Bold, SourceHanSansCN;
  font-weight: bold;
  color: #209f44;
  line-height: 36px;
  letter-spacing: 1px;
  text-align: center;
  padding-bottom: 50px;
}
</style>
