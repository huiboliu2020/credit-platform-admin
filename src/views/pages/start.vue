<template>
  <div v-loading.fullscreen.lock="fullscreenLoading" >
    <!-- 登录中...-->
  </div>
</template>

<script>
import Cookies from 'js-cookie'
let Base64 = require('js-base64').Base64
export default {
  data () {
    return {
      fullscreenLoading: true
    }
  },
  mounted () {
    var dataForm = {
      username: this.getQueryString('name'),
      password: this.getQueryString('pass'),
      uuid: 'ca6ab0cb-3544-45ce-87cd-a678d63c0f55',
      captcha: "123456"
    }
    this.$http.post('/loginNoCaptcha', dataForm).then(res => {
      if (res.data.code === 0) {
        Cookies.set('token', res.data.data.token)
        localStorage.setItem("token",res.data.data.token)
        localStorage.setItem("userRegionId",res.data.data.regionId)
        localStorage.setItem("userRegionName",res.data.data.regionName)
        localStorage.setItem('realName', res.data.realName)
      }
    })
  },
  methods: {
    getQueryString(key) {
      let after = window.location.search
      after = after.substr(1) || window.location.hash.split("?")[1]
      if (after) {
        let newstr = Base64.decode(after)
        let reg = new RegExp("(^|&)" + key + "=([^&]*)(&|$)")
        let r = newstr.match(reg)
        if (r != null) {
          return decodeURIComponent(r[2])
        } else {
          return null
        }
      }
    }
  }
}
</script>
