<template>
  <el-dialog :visible.sync="visible" :title="insert ? $t('add') : $t('update')" :close-on-click-modal="false" :close-on-press-escape="false">
    <el-form :model="dataForm" size="small"  :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" label-width="120px">
      <el-form-item v-show="isShow" prop="parentName" label="上级行政区">
        <treeselect
            :multiple="false"
            :options="options"
            :normalizer="normalizer"
            :load-options="loadOptions"
            placeholder="请选择上级行政区"
            @select="treeNodeSelect"
            class="small_treeselect"
            ref="mytree"
            v-model="dataForm.parentRegionId"
            clearable
        />
      </el-form-item>
      <el-form-item prop="regname" label="区域名称">
        <el-input v-model="dataForm.regname" placeholder="请输入区域名称" clearable></el-input>
      </el-form-item>
      <el-form-item prop="regionid" label="区域编号">
        <el-input v-model="dataForm.regionid" placeholder="请输入区域编号" clearable></el-input>
      </el-form-item>
      <el-form-item prop="population" label="人口（万）">
        <el-input v-model="dataForm.population" placeholder="请输入人口" clearable></el-input>
      </el-form-item>
      <el-form-item prop="acreage" label="面积（km²）">
        <el-input v-model="dataForm.acreage" placeholder="请输入面积" clearable></el-input>
      </el-form-item>
      <el-form-item prop="introduction" label="简介">
        <el-input v-model="dataForm.introduction" placeholder="请输入简介" clearable></el-input>
      </el-form-item>
    </el-form>
    <template slot="footer">
      <el-button @click="visible = false" size="small">{{ $t('cancel') }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle()" size="small">{{ $t('confirm') }}</el-button>
    </template>
  </el-dialog>
</template>

<script>
import debounce from 'lodash/debounce'
import Treeselect from '@riophae/vue-treeselect'
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
export default {
  data () {
    return {
      isShow: false,
      visible: false,
      insert: true,
      regionList: [],
      regionListVisible: false,
      options: [],
      dataForm: {
        id: '',
        parentRegionId: null,
        regname: '',
        regionid: '',
        regionseq: 0,
        population: '',
        acreage: '',
        introduction: '',
      }
    }
  },
  computed: {
    dataRule () {
      return {
        parentRegionId: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        regname: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        regionseq: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        regionid: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        population: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        acreage: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ],
        introduction: [
          { required: true, message: this.$t('validate.required'), trigger: 'blur' }
        ]
      }
    }
  },
  components: {
    Treeselect
  },
  methods: {
    normalizer (node) {
      let obj
      // 已经绑定了子节点
      if (node.children && node.children.length > 0) {
        obj = {
          id: node.regionid,
          label: node.regname,
          children: node.children
        }
      } else {
        // 如果是最后一层节点
        if (node.hashchildarea === 1) {
          obj = {
            id: node.regionid,
            label: node.regname
          }
          delete node.children
        } else {
          obj = {
            id: node.regionid,
            label: node.regname,
            children: null
          }
        }
      }
      return obj
    },
    loadOptions ({ action, parentNode, callback }) {
      if (action === 'LOAD_CHILDREN_OPTIONS') {
        const url = '/regions/busregions/regionid?regionid=' + parentNode.regionid
        return this.$http.get(url).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          if (res.data.length === 0) {
            parentNode.children = []
            this.$message.warning('此节点没有子节点！')
          } else {
            parentNode.children = res.data
          }
          callback()
        }).catch(() => {
        })
      }
    },
    treeNodeSelect (node, instanceId) {
      this.url = `${window.SITE_CONFIG.apiURL}/farmers/busfarmers/upload?regionid=` + node.regionid + '&regname=' + node.regname + `&token=${localStorage.getItem('token')}`
      this.selectNode = node
      this.dataForm.regionid = node.regionid
    },
    getSubjectList () {
      return this.$http.get('/regions/busregions/regionid?regionid=' + localStorage.userRegionId + '&firstInto=' + 1).then(({ data: res }) => {
        if (res.code !== 0) {
          return this.$message.error(res.msg)
        }
        this.options = res.data
        this.dataForm.regionid = res.data[0].regionId
      }).catch(() => {
      })
    },
    init (id) {
      if (this.insert === true) {
        this.isShow = true
      } else {
        this.isShow = false
      }
      this.visible = true
      this.dataForm.regionid = null
      this.$nextTick(() => {
        this.$refs.dataForm.resetFields()
        this.dataForm.id = id
        if (this.dataForm.id) {
          this.insert = false
          this.getInfo()
        }
        Promise.all([
          this.getSubjectList()
        ])
      })
    },
    // 获取信息
    getInfo () {
      this.$http.get(`/regions/busregions/${this.dataForm.id}`).then(({ data: res }) => {
        if (res.code !== 0) {
          return this.$message.error(res.msg)
        }
        this.dataForm = {
          ...this.dataForm,
          ...res.data
        }
        this.$refs.regionListTree.setCurrentKey(this.dataForm.pid)
      }).catch(() => {})
    },
    // 表单提交
    dataFormSubmitHandle: debounce(function () {
      if (this.isShow) {
        const treeValue = this.$refs.mytree.value
        if (treeValue === null || treeValue === undefined || treeValue.length === 0) {
          this.$message.error('请选择上级行政区!')
          return false
        }
      }
      this.$refs.dataForm.validate((valid) => {
        if (!valid) {
          return false
        }
        this.$http[this.insert ? 'post' : 'put']('/regions/busregions', this.dataForm).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          this.$message({
            message: this.$t('prompt.success'),
            type: 'success',
            duration: 500,
            onClose: () => {
              this.visible = false
              this.$emit('refreshDataList')
            }
          })
        }).catch(() => {})
      })
    }, 1000, { leading: true, trailing: false })
  }
}
</script>

<style lang="scss">
.mod-sys__region {
  .region-list {
    .el-input__inner,
    .el-input__suffix {
      cursor: pointer;
    }
  }
}
</style>
