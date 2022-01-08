import Vue from 'vue'
import Element from 'element-ui'
import App from '@/App'
import i18n from '@/i18n'
import router from '@/router'
import store from '@/store'
import '@/icons'
import '@/element-ui/theme/index.css'
import '@/assets/scss/aui.scss'
import http from '@/utils/request'
import renRadioGroup from '@/components/ren-radio-group'
import renSelect from '@/components/ren-select'
import renProcessMultiple from '@/components/ren-process-multiple'
import renProcessStart from '@/components/ren-process-start'
import renProcessRunning from '@/components/ren-process-running'
import renProcessDetail from '@/components/ren-process-detail'
import renDeptTree from '@/components/ren-dept-tree'
import renRegionTree from '@/components/ren-region-tree'
import regionTreeselect from '@/components/region-treeselect'
import { hasPermission, getDictLabel } from '@/utils'
import cloneDeep from 'lodash/cloneDeep'
import _ from 'lodash'
import 'xe-utils'
import VXETable from 'vxe-table'
import XEUtils from 'xe-utils'
import Numeral from 'numeral'
import 'vxe-table/lib/index.css'
import {
  isMobile,
  isIdCard,
  getBirth,
  getSex,
  getGender,
  toFixed
} from '@/utils/validate'
import moment from 'moment' // 导入模块
import * as echarts from 'echarts'

import Print from 'vue-print-nb'
Vue.use(Print)

moment.locale('zh-cn') // 设置语言 或 moment.lang('zh-cn');
Vue.prototype.$moment = moment // 赋值使用

Vue.use(VXETable)
Vue.use(XEUtils)
Vue.use(Numeral)
Vue.config.productionTip = false

Vue.use(Element, {
  size: 'default',
  i18n: (key, value) => i18n.t(key, value)
})

Vue.use(renRadioGroup)
Vue.use(renSelect)
Vue.use(renDeptTree)
Vue.use(renRegionTree)
Vue.use(renProcessMultiple)
Vue.use(renProcessStart)
Vue.use(renProcessRunning)
Vue.use(renProcessDetail)
Vue.use(regionTreeselect)

// 挂载全局
Vue.prototype.$echarts = echarts
Vue.prototype.$http = http
Vue.prototype.$hasPermission = hasPermission
Vue.prototype.$getDictLabel = getDictLabel
Vue.prototype.$isMobile = isMobile // 是否是手机号
Vue.prototype.$isIdCard = isIdCard // 身份证号码校验
Vue.prototype.$getBirth = getBirth // 身份证号码获取出生日期
Vue.prototype.$getSex = getSex // 身份证号码获取性别
Vue.prototype.$getGender = getGender // 身份证号码获取性别
Vue.prototype.$toFixed = toFixed // 四舍五入
Vue.prototype.XEUtils = XEUtils
Vue.prototype._ = _ //js常用方法，参考lodashjs.com/docs
Vue.prototype.Numeral = Numeral
// 保存整站vuex本地储存初始状态
window.SITE_CONFIG['storeState'] = cloneDeep(store.state)

// el-table表格使用的金额格式化工具(单位：分)
Vue.prototype.elMoneyFormatter = function (row, column, cellValue) {
  if (_.isFinite(_.toNumber(cellValue))) {
    return Numeral(_.divide(cellValue, 100)).format('0,000.00');
  }
  return cellValue;
}

// 四舍五入保留2位小数
Vue.prototype.toFixedToTwo = function (row, column,cellValue) {
  return toFixed(cellValue,2);
}
new Vue({
  i18n,
  router,
  store,
  render: h => h(App)
}).$mount('#app')
