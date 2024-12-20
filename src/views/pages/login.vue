<template>
<!-- aui-page__login -->
  <div class="api-login-color">
    <div class="api-login-bg">
<!--      <img class="logo-icons" src="../../assets/img/logo.png"/>-->
      <div class="aui-content__wrapper">
        <main class="aui-content">
          <div class="login-body-main">
            <div class="login-body-left">
              <div class="linear-t"></div>
              <div class="linear-t"></div>
              <div class="left-list">
                <div v-for="(item,index) in desData" :key="index" class="left-item">
                  <div class="left-item-l">
                     <img  :src="item.img" />
                  </div>
                  <div class="left-item-r">
                    <p>{{item.title}}</p>
                    <p>{{item.des}}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="login-body">
              <p class="login-min-title">{{ $t('brand.lg') }}</p>
              <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" status-icon>
                <el-form-item prop="username">
                  <div class="bg-linear-gradient">
                    <el-input v-model="dataForm.username" :placeholder="'请输入'+ $t('login.username')">
                      <!-- <span slot="prefix" class="el-input__icon">
                        <img src="../../assets/img/username.png" style="width: 20px;height: 20px"/>
                      </span> -->
                    </el-input>
                  </div>
                </el-form-item>
                <el-form-item prop="password">
                  <div class="bg-linear-gradient">
                    <el-input v-model="dataForm.password" type="password" :placeholder="'请输入'+ $t('login.password')">
                      <!-- <span slot="prefix" class="el-input__icon">
                        <img src="../../assets/img/password.png" style="width: 20px;height: 20px"/>
                      </span> -->
                    </el-input>
                  </div>
                </el-form-item>
                <el-form-item prop="captcha">
                  <el-row :gutter="20">
                    <el-col :span="14">
                      <div class="bg-linear-gradient">
                        <el-input v-model="dataForm.captcha" :placeholder="$t('login.captcha')"></el-input>
                      </div>
                    </el-col>
                    <el-col :span="10" class="login-captcha">
                      <img :src="captchaPath" @click="getCaptcha()"/>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="dataFormSubmitHandle()" class="w-percent-btn">{{ $t('login.title') }}</el-button>
                </el-form-item>

              </el-form>
              <div class="text-gx">感谢您的来访，若有使用需求，请将您的联系方式和需求发送到<span>shangwuhezuo@pingpukj.com</span>，将有专人联系您</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import debounce from 'lodash/debounce'
import { messages } from '@/i18n'
import { getUUID } from '@/utils'
export default {
  data () {
    return {
      desData:[
        {
          title:'大数据查询',
          des:'农业农村基础信息查询，涉农市场分析决策数据库分析决策数据库支撑',
          img:require('../../assets/img/logo_icons_01.png')
        },
        {
          title:'风险预警',
          des:'对农村市场潜在风险及时预警，提供预警咨询服务',
          img:require('../../assets/img/logo_icons_02.png')
        },
        {
          title:'决策咨询',
          des:'为监管者和领导者提供农村决策咨询服务',
          img:require('../../assets/img/logo_icons_03.png')
        },
        {
          title:'行业研究',
          des:'行业研究成果应用定期发布农村监测预警服务',
          img:require('../../assets/img/logo_icons_04.png')
        }
      ],
      i18nMessages: messages,
      captchaPath: '',
      dataForm: {
        username: '',
        password: '',
        uuid: '',
        captcha: ''
      },

    }
  },
  computed: {
    dataRule () {
      return {
        username: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        password: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        captcha: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ]
      }
    }
  },
  created () {
    this.getCaptcha()
  },
  methods: {
    // 获取验证码
    getCaptcha () {
      this.dataForm.uuid = getUUID()
      this.captchaPath = `${window.SITE_CONFIG.apiURL}/captcha?uuid=${this.dataForm.uuid}`
    },
    // 表单提交
    dataFormSubmitHandle: debounce(function () {
      this.$refs.dataForm.validate((valid) => {
        if (!valid) {
          return false
        }
        this.$http.post('/login', this.dataForm).then(({ data: res }) => {
          if (res.code !== 0) {
            this.getCaptcha()
            return this.$message.error(res.msg)
          }
          Cookies.set('token', res.data.token)
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('userToken', res.data.userToken)
          localStorage.setItem('userRegionId', res.data.regionId)
          localStorage.setItem('userRegionName', res.data.regionName)
          localStorage.setItem('realName', res.data.realName)
          localStorage.setItem('username', res.data.username)
          localStorage.setItem('platformFlag', res.data.platformFlag)
          this.$store.state.user.id = res.data.userId
          this.$store.state.user.username = res.data.username
          this.$router.replace({ name: 'home' }).catch(() => {})
        }).catch(() => {})
      })
    }, 1000, { leading: true, trailing: false })
  }
}
</script>
<style scoped lang="scss">
p{
  margin:0;
  padding:0;
}
.api-login-color{
  width:100%;
  height:100vh;
  // background:linear-gradient(133deg, #F5FFF6 0%, #EAFFEB 100%);
}

.api-login-bg::after{
  // background:linear-gradient(133deg, #F5FFF6 0%, #EAFFEB 100%);;
  background-size: 100% 100%;
}
.api-login-bg{
  background:url('~@/assets/img/login_bg.jpg') 100% 100% no-repeat;
  background-size: 100% 100%;
  position: absolute;
  // top:0;
  left:0;
  bottom:0;
  right:0;
  z-index:0;
  min-height: 100vh;
}
.logo-icons{
  position:absolute;
  top:28px;
  left:78px;
}
.login-title{
  font-size: 40px;
  font-family: SourceHanSansCN-Bold, SourceHanSansCN;
  font-weight: bold;
  color: #209F44;
  line-height: 60px;
  letter-spacing: 2px;

}
.login-min-title{
  letter-spacing: 1px;
  margin:30px 0;
  font-size: 25px;
  font-family: PingFang SC;
  font-weight: bold;
  color: #333333;

}
.aui-content{
  position: absolute;
  top:50%;
  left:50%;
  transform: translate(-50%,-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100%;
  text-align: center;
}
.aui-content__wrapper{
  background-color:transparent;
  overflow-x:hidden;
  overflow-y:auto;
  margin-left:0;
}
.login-body-main{
  position:relative;
  display: flex;
  background: #1B305D;
  overflow: hidden;
  box-shadow: 0px 0px 10px 0px rgba(59, 146, 73, 0.29);
  flex-direction: row;
  .login-body-left {
    width:570px;
    // height:500px;
    position: relative;
    .linear-t{
      position: absolute;
      left:0;
      width: 100%;
      height: 5px;
    }
    .linear-t:nth-child(1){
      top: 0;
      background-image: linear-gradient(to right,#2CABFF, #1C5692);
    }
    .linear-t:nth-child(2){
      bottom: 0;
      background-image: linear-gradient(to right, #1C5692, #2CABFF);
    }
  }
  .el-form-item{
    margin-bottom: 25px;
  }
  .el-form-item:nth-child(3){
    margin-bottom:53px;
  }
  .el-form-item:last-child{
    margin-bottom:20px;
  }
  .w-percent-btn{
    letter-spacing: 20px;
    background-color: #4568AF;
    font-size: 18px;
    color:#fff;
    width:360px;
  }
  /deep/ .el-input{
    border-radius: 24px;
  }
  /deep/ .el-input__inner{
      height: 48px;
      line-height: 48px;
      border:0 none;
      border:1px solid #D5DBE2;
      border-radius:0;
      font-size:16px;
  }
  /deep/ .el-input__prefix{
        left: 15px;
  }
  /deep/ .el-input--prefix .el-input__inner{
      padding-left: 45px;
  }
  .login-body{
    padding:0 60px 40px;
    background:#F2F9FF url('~@/assets/img/login-r-bg.png') 0 0 no-repeat;
    background-size:contain;
  }
  .text-gx{
    font-size: 14px;
    font-family: PingFang SC;
    font-weight: 400;
    color: #8F9497;
    line-height: 24px;
    text-align: left;
    width:390px;
    span{
      font-weight: bold;
    }
  }
}
.left-list{
  margin:30px 0;
}
.left-item{
  display: flex;
  flex-direction: row;
  // justify-content: space-between;
  background: rgba(46, 78, 133, 0.95);
  margin: 0 50px 18px;
  padding: 12px 30px;
}
.left-item:last-child{
  margin-bottom: 0;
}
@keyframes iconMove {
  0% {top:-1px}
  50% {top:1px}
  100% {top:-1px}
}
.left-item-l{
  display: block;
  height: 75px;
  position: relative;
  padding-left:120px;
  img{
    position: absolute;
    top:-1px;
    left:0;
    animation: iconMove 1s ease-out infinite;
    // transition: 1s all;
  }
}
.left-item-r{
  display: flex;
  flex-direction: column;

}
.left-item-r p:nth-child(1){
  font-size: 16px;
  font-family: PingFang SC;
  font-weight: 500;
  color: #FFFFFF;
  line-height: 24px;
  text-align: left;
}
.left-item-r p:nth-child(2){
  font-size: 14px;
  font-family: PingFang SC;
  font-weight: 400;
  color: #BFC3CF;
  line-height: 22px;
  text-align: left;
}

</style>
