<template>
  <el-dialog
    :visible.sync="visible"
    :title="$t('updatePassword.title')"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :append-to-body="true">
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" label-width="120px">
      <el-form-item :label="$t('updatePassword.username')">
        <span>{{ $store.state.user.username }}</span>
      </el-form-item>
      <el-form-item prop="oldpassword" :label="$t('updatePassword.password')">
        <el-input v-model="dataForm.oldpassword" type="password" :placeholder="$t('updatePassword.password')"></el-input>
      </el-form-item>
      <el-form-item prop="password" :label="$t('updatePassword.newPassword')">
        <el-input v-model="dataForm.password" type="password" :placeholder="$t('updatePassword.newPassword')"></el-input>
      </el-form-item>
      <el-form-item prop="confirmpassword" :label="$t('updatePassword.confirmPassword')">
        <el-input v-model="dataForm.confirmpassword" type="password" :placeholder="$t('updatePassword.confirmPassword')"></el-input>
      </el-form-item>
    </el-form>
    <template slot="footer">
      <el-button @click="visible = false">{{ $t('cancel') }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle()">{{ $t('confirm') }}</el-button>
    </template>
  </el-dialog>
</template>

<script>
import debounce from 'lodash/debounce'
import { clearLoginInfo } from '@/utils'
export default {
  data () {
    return {
      visible: false,
      dataForm: {
        oldpassword: '',
        password: '',
        confirmpassword: '',
        username:''
      }
    }
  },
  computed: {
    dataRule () {
      let pwdPattern = (rule,value,callback) =>{
        let patt = /^(?=.*\d)(?=.*[a-zA-Z])((?=.*[`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘'，。、])?[\da-zA-Z`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~!@#￥%……&*（）——\-+={}|《》？：“”【】、；‘'，。、]){8,20}$/;
        if (value && !patt.test(value)) {
          callback(new Error("密码至少包含数字和字母组合，支持特殊字符，长度8-20位。"));
        } else {
          callback();
        }
      }
      var validateConfirmPassword = (rule, value, callback) => {
        if (this.dataForm.password !== value) {
          return callback(new Error(this.$t('updatePassword.validate.confirmPassword')))
        }
        callback()
      }
      return {
        oldpassword: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        password: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' },
          {validator: pwdPattern, trigger: 'blur'}
        ],
        confirmpassword: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' },
          {validator: pwdPattern, trigger: 'blur'},
          { validator: validateConfirmPassword, trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    init () {
      this.visible = true
      this.$nextTick(() => {
        this.$refs.dataForm.resetFields()
      })
    },
    // 表单提交
    dataFormSubmitHandle: debounce(function () {
      this.$refs.dataForm.validate((valid) => {
        if (!valid) {
          return false
        }
        this.dataForm.username = localStorage.getItem("username");
        this.$http.put(`${window.SITE_CONFIG.xinNongYun}usercenter/user/updatePassword`, this.dataForm, {headers:{
          "x-platform-flag":localStorage.getItem("platformFlag"),"x-access-token":localStorage.getItem("userToken")
          }}).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          this.$message({
            message: res.msg,
            type: 'success',
            duration: 1000,
            onClose: () => {
              this.visible = false
              clearLoginInfo()
              this.$router.replace({ name: 'login' })
            }
          })
        }).catch(() => {})
      })
    }, 1000, { leading: true, trailing: false })
  }
}
</script>
