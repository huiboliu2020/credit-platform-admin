<template>
  <!--
    使用：
    1、size="small" 小尺寸，不写默认尺寸
    2、clearable：下拉列表值是否可清除
    <region-treeselect v-model="dataForm.regionId" @change="onchange" size="small" clearable/>

    methods: {
      onchange({regionId, regionName, hasChildArea}) {
        this.dataForm.regionId = regionId;
        this.dataForm.regionName = regionName;
        this.dataForm.hasChildArea = hasChildArea;
      }
    }
  -->
  <treeselect :placeholder="placeholder" :clearable="clearable" :normalizer="normalizer" :options="options" :disabled="disabled"
              :load-options="loadOptions" @select="onSelect" @input="onInput" :value="value" :class="classes"/>
</template>

<script>
  import Treeselect from '@riophae/vue-treeselect'
  import '@riophae/vue-treeselect/dist/vue-treeselect.css'

  export default {
    name: 'RegionTreeselect',
    components: {Treeselect},
    data() {
      return {
        options: [], // 下拉列表有数据
        selectedNode: null // 当前选中的节点
      }
    },
    props: {
      yanshi: Boolean, // 是否演示
      placeholder: {
        type: String,
        default: '请选择行政区划'
      },
      initRegionId: String, // 初始顶层区划ID
      disabled: Boolean, // 是否可用
      clearable: Boolean, // 是否可清空
      valueClearable: Boolean, // 当清空下拉列表时，是否返回null值。true返回null，false返回当前树最高节点值
      value: String, // 当前选中值
      size: String,  // 尺寸：small（小）
      level: { // 区域最大可展开层级：1-省，2-市，3-县/区,4-镇，5-村
        type: Number,
        default: 5
      }
    },
    computed: {
      // 控件尺寸大小
      classes() {
        return this.size == 'small' ? 'small_treeselect' : this.size == 'medium' ? 'medium_treeselect' : 'large_treeselect'
      }
    },
    created() {
      this.initSelectTree()
    },
    methods: {
      normalizer(node) {
        let obj = {
          id: node.regionid,
          label: node.regname,
          children: node.children && node.children.length > 0 ? node.children : node.hashchildarea == 1 ? '' : null
        }

        // 处理展示层级
        if (obj.id) {
          let l1 = this.level == 1 && obj.id.length == 2;
          let l2 = this.level == 2 && obj.id.length == 4;
          let l3 = this.level == 3 && obj.id.length == 6;
          let l4 = this.level == 4 && obj.id.length == 9;
          if (l1 || l2 || l3 || l4) {
            obj.children = '';
          }
        }

        return obj
      },
      loadOptions({action, parentNode, callback}) {
        if (action === 'LOAD_CHILDREN_OPTIONS') {
          let url = '/regions/busregions/regionid?regionid=' + parentNode.regionid
          this.$http.get(url).then(({data: res}) => {
            if (res.code !== 0) {
              return this.$message.error(res.msg)
            }
            if (res.data.length === 0) {
              parentNode.children = []
              if (!this.yanshi) {
                this.$message.warning('此节点没有子节点！')
              }
            } else {
              parentNode.children = res.data
            }
            callback()
          })
        }
      },
      // 选择某一节点触发，保存最后选择的节点
      onSelect(node) {
        this.selectedNode = node
      },
      // 列表值发生变化时触发
      onInput(value) {
        if (value) {
          this.emitChangeEvent(this.selectedNode)
          this.$emit('input', value)
        } else {
          this.emitChangeEvent(this.options[0])
          this.$emit('input', this.valueClearable ? null : (this.initRegionId || localStorage.userRegionId))
        }
      },
      // 向外层派发change事件
      emitChangeEvent(node) {
        if (!node) {
          return
        }
        let regionId = node.regionid
        let obj = {
          regionId,
          regionName: node.regname,
          hasChildren: node.hashchildarea == 0
        }
        console.log('区域下拉列表', obj)
        this.$emit('change', obj)
      },
      // 初始化根节点
      initSelectTree: function () {
        let url = `/regions/busregions/regionid?regionid=${this.initRegionId || localStorage.userRegionId}&firstInto=1`
        this.$http.get(url).then(({data: res}) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          if (this.yanshi) {
            this.options = [
              {
                id: '130503100',
                regionid: '130503100',
                regname: '南大郭镇',
                level: 4,
                children: [
                  {
                    id: '130503100226',
                    regionid: '130503100226',
                    regname: '南高村',
                    level: 4,
                    children: []
                  },{
                    id: '130503100206',
                    regionid: '130503100206',
                    regname: '李马村',
                    level: 5,
                    children: []
                  }
                ]
              }
            ]
          } else {
            console.log('初始化根节点', res.data)
            this.options = res.data
          }
          this.emitChangeEvent(this.options[0])
        })
      },
    }
  }
</script>
<style scoped lang="scss">

  /deep/
  .vue-treeselect__control {
    display: block;
    height: 40px;

    .vue-treeselect__input-container {
      height: 40px;
    }

    .vue-treeselect__single-value {
      line-height: 39px;
    }

    .vue-treeselect__x-container {
      padding-right: 8px;
    }
  }

  .el-form-item--medium /deep/, .medium_treeselect /deep/ {
    .vue-treeselect__control {
      display: block;
      height: 36px;
    }

    .vue-treeselect__input-container {
      height: 36px;
    }

    .vue-treeselect__placeholder, .vue-treeselect__single-value {
      line-height: 35px;
    }
  }

  .small_treeselect /deep/ {
    .vue-treeselect__control {
      display: block;
      height: 32px;
    }

    .vue-treeselect__input-container {
      height: 32px;
    }

    .vue-treeselect__placeholder, .vue-treeselect__single-value {
      line-height: 31px;
    }
  }
</style>
