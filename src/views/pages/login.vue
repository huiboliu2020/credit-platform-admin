<template>
<!-- aui-page__login -->
  <div class="api-login-color">
    <div class="aui-wrapper api-login-bg">
      <div class="aui-content__wrapper">
        <main class="aui-content">
          <p class="login-title">{{ $t('brand.lg') }}</p>
          <div class="login-body-main">
            <div class="login-body">
              <p class="login-min-title">用户登录</p>
              <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" status-icon>
                <el-form-item prop="username">
                  <div class="bg-linear-gradient">
                    <el-input v-model="dataForm.username" :placeholder="$t('login.username')">
                      <span slot="prefix" class="el-input__icon">
                        <img src="../../assets/img/username.png" style="width: 20px;height: 20px"/>
                      </span>
                    </el-input>
                  </div>
                </el-form-item>
                <el-form-item prop="password">
                  <div class="bg-linear-gradient">
                    <el-input v-model="dataForm.password" type="password" :placeholder="$t('login.password')">
                      <span slot="prefix" class="el-input__icon">
                        <img src="../../assets/img/password.png" style="width: 20px;height: 20px"/>
                      </span>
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
              <div class="zhmm">
                <span>找回密码</span>
                <router-link :to="'/register'" tag="span">注册账号</router-link>
              </div>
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
          localStorage.setItem('userRegionId', res.data.regionId)
          localStorage.setItem('userRegionName', res.data.regionName)
          localStorage.setItem('realName', res.data.realName)
          localStorage.setItem('username', res.data.username)
          this.$store.state.user.id = res.data.id
          this.$store.state.user.username = res.data.username
          if(res.data.userType == 2) {
            this.$router.replace({ name: 'userinfo' })
          } else {
            this.$router.replace({ name: 'home' })
          }
        }).catch(() => {})
      })
    }, 1000, { leading: true, trailing: false })
  }
}
</script>
<style scoped lang="scss">
.api-login-color{
  width:100%;
  height:100vh;
  background:linear-gradient(133deg, #F5FFF6 0%, #EAFFEB 100%);
}
.api-login-bg::after{
  // background:linear-gradient(133deg, #F5FFF6 0%, #EAFFEB 100%);;
  background-size: 100% 100%;
}
.api-login-bg{
  background:url('~@/assets/img/bg-bottom.png') 0 100% no-repeat;
  background-size: contain;
  position: absolute;
  // top:0;
  left:0;
  bottom:0;
  right:0;
  z-index:0;
  min-height: 100vh;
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
  font-size: 24px;
  font-family: SourceHanSansCN-Medium, SourceHanSansCN;
  font-weight: 500;
  color: #111111;
  line-height: 36px;
  letter-spacing: 1px;
  margin:30px 0;

}
.aui-content{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
    min-height: 100%;
    padding: 0px 20px 50px;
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
  border-radius: 10px;
  background: #fff;
  overflow: hidden;
  box-shadow: 0px 0px 10px 0px rgba(59, 146, 73, 0.29);
  .el-form-item{
    margin-bottom: 40px;
  }
  .w-percent-btn{
    letter-spacing: 20px;
    background-color: #209F44;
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
      border-bottom:1px solid #DDDDDD;
      border-radius:0;
      font-size:18px;
  }
  /deep/ .el-input__prefix{
        left: 15px;
  }
  /deep/ .el-input--prefix .el-input__inner{
      padding-left: 45px;
  }
  .login-body{
    padding:0 90px 40px;
  }
  .zhmm{
    position:absolute;
    bottom:40px;
    right:90px;
    color:#666666;
    width:360px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    cursor: pointer;

  }
}

</style>
