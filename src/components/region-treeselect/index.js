import RegionTreeselect from './src/region-treeselect'

RegionTreeselect.install = function (Vue) {
  Vue.component(RegionTreeselect.name, RegionTreeselect)
}

export default RegionTreeselect
