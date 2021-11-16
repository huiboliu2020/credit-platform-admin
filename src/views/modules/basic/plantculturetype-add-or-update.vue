<template>
  <el-dialog :visible.sync="visible" :title="!dataForm.id ? $t('add') : $t('update')" :close-on-click-modal="false"
             :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()"
             :label-width="$i18n.locale === 'en-US' ? '120px' : '80px'">
      <el-form-item label="用地类型" label-width="160px" prop="landType">
        <ren-select v-model="dataForm.landType" placeholder="用地类型" dict-type="land_type" clearable/>
      </el-form-item>
      <el-form-item label="种植/养殖/消耗品种" label-width="160px" prop="plantOrCultureType">
        <el-input v-model="dataForm.plantOrCultureType" placeholder="种植/养殖/消耗品种"></el-input>
      </el-form-item>
      <el-form-item label="碳汇/碳排放" label-width="160px" prop="carbonType">
        <el-radio-group v-model="dataForm.carbonType">
          <el-radio :label='0'>碳汇</el-radio>
          <el-radio :label='1'>碳排放</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="排序" label-width="160px" prop="sort">
        <el-input v-model="dataForm.sort" placeholder="排序"></el-input>
      </el-form-item>
      <el-form-item label="是否启用" label-width="160px" prop="isUsed">
        <el-radio-group v-model="dataForm.isUsed">
          <el-radio :label='0'>启用</el-radio>
          <el-radio :label='1'>不启用</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="备注" label-width="160px" prop="remark">
        <el-input v-model="dataForm.remark" placeholder="备注"></el-input>
      </el-form-item>
    </el-form>
    <template slot="footer">
      <el-button @click="visible = false">{{ $t('cancel') }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle()">{{ $t('confirm') }}</el-button>
    </template>
  </el-dialog>
</template>

<script>
import debounce from 'lodash/debounce'

export default {
  data() {
    return {
      visible: false,
      dataForm: {
        id: '',
        landType: '',
        plantOrCultureType: '',
        carbonType: 0,
        sort: '',
        isUsed: 0,
        remark: ''
      }
    }
  },
  computed: {
    dataRule() {
      return {
        landType: [
          {required: true, message: this.$t('validate.required'), trigger: 'blur'}
        ],
        plantOrCultureType: [
          {required: true, message: this.$t('validate.required'), trigger: 'blur'}
        ],
        sort: [
          {required: true, message: this.$t('validate.required'), trigger: 'blur'}
        ],
        isUsed: [
          {required: true, message: this.$t('validate.required'), trigger: 'blur'}
        ]
      }
    }
  },
  methods: {
    init() {
      this.visible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].resetFields()
        if (this.dataForm.id) {
          this.getInfo()
        }
      })
    },
    // 获取信息
    getInfo() {
      this.$http.get(`/basic/plantculturetype/${this.dataForm.id}`).then(({data: res}) => {
        if (res.code !== 0) {
          return this.$message.error(res.msg)
        }
        this.dataForm = {
          ...this.dataForm,
          ...res.data
        }
      }).catch(() => {
      })
    },
    // 表单提交
    dataFormSubmitHandle: debounce(function () {
      this.$refs['dataForm'].validate((valid) => {
        if (!valid) {
          return false
        }
        this.$http[!this.dataForm.id ? 'post' : 'put']('/basic/plantculturetype/', this.dataForm).then(({data: res}) => {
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
        }).catch(() => {
        })
      })
    }, 1000, {'leading': true, 'trailing': false})
  }
}
</script>
