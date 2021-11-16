<template>
  <transition name="el-fade-in-linear">
    <router-view />
  </transition>
</template>

<style>
  .el-table th.gutter{
    display: table-cell!important;
  }

  .vue-treeselect__control{
    display: block !important;
    height: 39px !important;
  }
  .vue-treeselect__placeholder, .vue-treeselect__single-value{
    line-height:41px;
  }
  .vue-treeselect__single-value{
    line-height:41px;
  }

  .small_treeselect .vue-treeselect__control{
    display: block !important;
    height: 32px !important;
  }
  .small_treeselect .vue-treeselect__placeholder, .vue-treeselect__single-value{
    line-height:33px;
  }
  .small_treeselect .vue-treeselect__single-value{
    line-height:33px;
  }
</style>
<script>
import Cookies from 'js-cookie'
import { messages } from '@/i18n'
export default {
  watch: {
    '$i18n.locale': 'i18nHandle'
  },
  created () {
    this.i18nHandle(this.$i18n.locale)
  },
  methods: {
    i18nHandle (val, oldVal) {
      Cookies.set('language', val)
      document.querySelector('html').setAttribute('lang', val)
      document.title = messages[val].brand.lg
      // 非登录页面，切换语言刷新页面
      if (this.$route.name !== 'login' && oldVal) {
        window.location.reload()
      }
    }
  }
}
</script>
