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
  <treeselect :placeholder="placeholder" :clearable="clearable" :normalizer="normalizer" :options="options"
              :load-options="loadOptions" @select="onSelect" @input="onInput" :value="value" :class="classes"/>
</template>

<script>
  import Treeselect from '@riophae/vue-treeselect'
  import '@riophae/vue-treeselect/dist/vue-treeselect.css'

  export default {
    name: "RegionTreeselect",
    components: {Treeselect},
    data() {
      return {
        options: [], // 下拉列表有数据
        placeholder: '请选择行政区划',
        selectedNode: null // 当前选中的节点
      }
    },
    props: {
      clearable: Boolean, // 是否可清空
      value: String, // 当前选中值
      size: String  // 尺寸：small（小）
    },
    computed: {
      // 控件尺寸大小
      classes() {
        return this.size == 'small' ? 'small_treeselect' : '';
      }
    },
    created() {
      this.initSelectTree();
    },
    methods: {
      normalizer(node) {
        return {
          id: node.regionid,
          label: node.regname,
          children: node.children && node.children.length > 0 ? node.children : node.hashchildarea == 1 ? "" : null
        };
      },
      loadOptions({action, parentNode, callback}) {
        if (action === 'LOAD_CHILDREN_OPTIONS') {
          let url = '/regions/busregions/regionid?regionid=' + parentNode.regionid;
          this.$http.get(url).then(({data: res}) => {
            if (res.code !== 0) {
              return this.$message.error(res.msg)
            }
            if (res.data.length === 0) {
              parentNode.children = [];
              this.$message.warning(`此节点没有子节点！`);
            } else {
              parentNode.children = res.data;
            }
            callback()
          })
        }
      },
      // 选择某一节点触发，保存最后选择的节点
      onSelect(node) {
        this.selectedNode = node;
      },
      // 列表值发生变化时触发
      onInput(value) {
        if(value) {
          this.emitChangeEvent(this.selectedNode);
          this.$emit('input', value)
        } else {
          this.emitChangeEvent(this.options[0]);
          this.$emit('input', localStorage.userRegionId)
        }
      },
      // 向外层派发change事件
      emitChangeEvent(node) {
        if (!node) {
          return
        }
        let regionId = node.regionid;
        let obj = {
          regionId,
          regionName: node.regname,
          hasChildren: node.hashchildarea == 0
        }
        console.log('区域下拉列表', obj);
        this.$emit('change', obj);
      },
      // 初始化根节点
      initSelectTree: function () {
        let url = `/regions/busregions/regionid?regionid=${localStorage.userRegionId}&firstInto=1`;
        this.$http.get(url).then(({data: res}) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg);
          }
          this.options = res.data;
          this.emitChangeEvent(this.options[0]);
        });
      },
    }
  }
</script>
