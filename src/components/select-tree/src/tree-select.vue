<template>
  <!--
    使用：
    1、size="small" 小尺寸，不写默认尺寸
    2、clearable：下拉列表值是否可清除
    <tree-select v-model="dataForm.regionId" url="/xxx/xxx/{id}"
        id="id" label="label" @change="onchange" size="small" clearable/>

    methods: {
      onchange({id, label, hasChildren}) {
        this.dataForm.id = id;
        this.dataForm.label = label;
        this.dataForm.hasChildren = hasChildren;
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
    name: 'tree-select',
    components: { Treeselect },
    data () {
      return {
        options: [], // 下拉列表有数据
        selectedNode: null // 当前选中的节点
      }
    },
    props: {
      clearable: Boolean, // 是否可清空
      value: String, // 当前选中值
      size: String,  // 尺寸：small（小）
      url: {  // 加载数据url
        type: String,
        required: true
      },
      placeholder: String,
      id: { // 下拉列表值属性
        type: String,
        default: 'id'
      },
      label: { // 下拉列表显示文本属性
        type: String,
        default: 'label'
      },
      children: { // 下拉列表子集合属性名称
        type: String,
        default: 'children'
      },
      initId: { // 初始化首次加载数据的id值
        type: String,
        default: ''
      },
      selectFirst: Boolean // 初始是否选中第一项
    },
    computed: {
      // 控件尺寸大小
      classes () {
        return this.size == 'small' ? 'small_treeselect' : ''
      }
    },
    created () {
      this.initSelectTree()
    },
    methods: {
      normalizer (node) {
        return {
          id: node[this.id],
          label: node[this.label],
          children: node[this.children] && node[this.children].length > 0 ? node[this.children] : node.hasChildren ? null : ''
        }
      },
      loadOptions ({ action, parentNode, callback }) {
        if (action === 'LOAD_CHILDREN_OPTIONS') {
          let url = this.url.replace('{id}', parentNode[this.id])
          this.$http.get(url).then(({ data: res }) => {
            if (res.code !== 0) {
              return this.$message.error(res.msg)
            }
            if (res.data.length === 0) {
              parentNode[this.children] = []
              this.$message.warning(`此节点没有子节点！`)
            } else {
              parentNode[this.children] = res.data
            }
            callback()
          })
        }
      },
      // 选择某一节点触发，保存最后选择的节点
      onSelect (node) {
        this.selectedNode = node
      },
      // 列表值发生变化时触发
      onInput (value) {
        if (value) {
          this.emitChangeEvent(this.selectedNode)
          this.$emit('input', value)
        } else {
          this.emitChangeEvent(this.options[0])
          this.$emit('input', this.initId)
        }
      },
      // 向外层派发change事件
      emitChangeEvent (node) {
        let obj = {
          id: node[this.id],
          label: node[this.label],
          hasChildren: node.hasChildren
        }
        this.$emit('change', obj)
      },
      // 初始化根节点
      initSelectTree: function () {
        let url = this.url.replace('{id}', this.initId)
        this.$http.get(url).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          this.options = res.data
          if (this.selectFirst) {
            this.emitChangeEvent(this.options[0])
          }
        })
      },
    }
  }
</script>
