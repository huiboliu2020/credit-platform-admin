<template>
  <el-dialog :visible.sync="visible" :title="!dataForm.id ? $t('add') : $t('update')" width="700px" :close-on-click-modal="false"
             :close-on-press-escape="false">
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" label-width="150px">
      <el-form-item label="测算模型名称" prop="modelName" style="width: 400px">
        <el-input v-model="dataForm.modelName" placeholder="测算模型名称" maxlength="50"></el-input>
      </el-form-item>
      <el-form-item label="用地类型" prop="landTypeId" style="width: 400px">
        <ren-select dict-type="land_type" v-model="dataForm.landTypeId" :hide-values="['2', '3', '5']" style="width: 100%" @change="getPlantTypes()"/>
      </el-form-item>
      <el-form-item label="种植/养殖/消耗品种" prop="plantTypeId" style="width: 400px">
        <el-select v-model="dataForm.plantTypeId" style="width: 100%" clearable>
          <el-option v-for="item in plantTypeList" :key="item.id" :label="item.plantOrCultureType" :value="item.id"/>
        </el-select>
      </el-form-item>
      <!-- 种植业类型 -->
      <div v-if="dataForm.landTypeId == '1'" :key="1">
        <el-form-item label="含水量" prop="waterContent" style="width: 400px">
          <el-input v-model.number="dataForm.waterContent" placeholder="含水量" maxlength="5"
                    oninput="if(isNaN(value)) {value = null};if(value.indexOf('.')>0){value=value.slice(0,value.indexOf('.')+3)};value=value.replace(/[^\d.]/g,'')"/>
        </el-form-item>
        <el-form-item label="经济系数" prop="coefficient" style="width: 400px">
          <el-input v-model.number="dataForm.coefficient" placeholder="经济系数" maxlength="5"
                    oninput="if(isNaN(value)) {value = null};if(value.indexOf('.')>0){value=value.slice(0,value.indexOf('.')+3)};value=value.replace(/[^\d.]/g,'')"/>
        </el-form-item>
        <el-form-item label="碳吸收率" prop="carbonRate" style="width: 400px">
          <el-input v-model.number="dataForm.carbonRate" placeholder="碳吸收率" maxlength="5"
                    oninput="if(isNaN(value)) {value = null};if(value.indexOf('.')>0){value=value.slice(0,value.indexOf('.')+3)};value=value.replace(/[^\d.]/g,'')"/>
        </el-form-item>
      </div>
      <!-- 湿地类型 -->
      <div v-else-if="dataForm.landTypeId == '6'" :key="2">
        <el-form-item label="湿地固碳速率" prop="carbonRate" style="width: 400px">
          <el-input v-model.number="dataForm.carbonRate" maxlength="5"
                    oninput="if(isNaN(value)) {value = null};if(value.indexOf('.')>0){value=value.slice(0,value.indexOf('.')+3)};value=value.replace(/[^\d.]/g,'')"/>
        </el-form-item>
        <el-form-item label="转换因子" prop="factor" style="width: 400px">
          <el-input v-model.number="dataForm.factor" maxlength="5"
                    oninput="if(isNaN(value)) {value = null};if(value.indexOf('.')>0){value=value.slice(0,value.indexOf('.')+3)};value=value.replace(/[^\d.]/g,'')"/>
        </el-form-item>
      </div>
      <!-- 林业和草地类型 -->
      <div v-else-if="dataForm.landTypeId == '4' || dataForm.landTypeId == '7'" :key="3">
        <el-form-item label="40年固碳量(kg/m2)" prop="carbonVolume" style="width: 400px">
          <ren-select dict-type="carbon_volume" v-model="dataForm.carbonVolume" style="width: 100%"/>
        </el-form-item>
        <el-form-item label="温度带" prop="thermalBelts" style="width: 400px">
          <ren-select dict-type="thermal_belts" v-model="dataForm.thermalBelts" style="width: 100%"/>
        </el-form-item>
        <el-form-item label="温度带修正因子" prop="factor" style="width: 400px">
          <el-input v-model.number="dataForm.factor" maxlength="5"
                    oninput="if(isNaN(value)) {value = null};if(value.indexOf('.')>0){value=value.slice(0,value.indexOf('.')+3)};value=value.replace(/[^\d.]/g,'')"/>
        </el-form-item>
      </div>
      <el-form-item label="计量单位" prop="unit" style="width: 400px">
        <ren-select dict-type="calc_unit_sink" v-model="dataForm.unit" style="width: 100%"></ren-select>
      </el-form-item>
      <el-form-item label="适用年份" prop="years" style="width: 700px">
        <el-checkbox v-model="dataForm.years" true-label="9999" false-label="" @change="yearChange">长期</el-checkbox>
        <div style="margin: 10px 0;"></div>
        <el-checkbox-group v-model="suitYears" :disabled="dataForm.years == '9999'">
          <el-checkbox v-for="year in getYears()" :label="year" :key="year">{{year}}年</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="说明" prop="remark" style="width: 620px">
        <el-input v-model="dataForm.remark" :rows="3" type="textarea" placeholder="说明" maxlength="250"></el-input>
      </el-form-item>
      <el-form-item label="依据文件" prop="attachments">
        <el-upload :action="uploadUrl" :on-remove="handleRemove" :on-preview="handlePreview"
                   multiple :limit="10" :on-exceed="handleExceed" :on-success="handleSuccess" :file-list="fileList">
          <el-button size="small" type="primary">点击上传</el-button>
        </el-upload>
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
    data () {
      return {
        visible: false,
        dataForm: {
          id: '',
          modelName: '',
          landTypeId: '',
          plantTypeId: '',
          coefficient: '',
          waterContent: '',
          carbonRate: '',
          factor: '',
          carbonVolume: '',
          thermalBelts: '',
          unit: '',
          years: '',
          attachments: '',
          remark: '',
          creator: '',
          createDate: ''
        },
        plantTypeList: [], // 指定用地类型下品种列表
        suitYears: [], // 勾选的适用年份
        fileList: [], // 上传文件列表
        uploadUrl: `${window.SITE_CONFIG.apiURL}/sys/oss/upload?token=${localStorage.getItem('token')}` // 文件上传url
      }
    },
    computed: {
      dataRule () {
        return {
          modelName: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'blur'
            }
          ],
          landTypeId: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'change'
            }
          ],
          plantTypeId: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'change'
            }
          ],
          factor: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'blur'
            }
          ],
          waterContent: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'blur'
            }
          ],
          carbonRate: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'blur'
            }
          ],
          carbonVolume: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'change'
            }
          ],
          thermalBelts: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'change'
            }
          ],
          coefficient: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'blur'
            }
          ],
          unit: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'change'
            }
          ],
          years: [
            {
              required: true,
              message: '请选择适用年份',
              trigger: 'change'
            }
          ],
          remark: [
            {
              required: true,
              message: this.$t('validate.required'),
              trigger: 'blur'
            }
          ],
        }
      }
    },
    methods: {
      init () {
        this.visible = true
        this.fileList = []
        this.suitYears = []
        this.$nextTick(() => {
          this.$refs['dataForm'].resetFields()
          if (this.dataForm.id) {
            this.getInfo()
          }
        })
      },
      // 获取信息
      getInfo () {
        this.$http.get(`/carbonsink/carbonsinkmodel/${this.dataForm.id}`).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          this.dataForm = {
            ...this.dataForm,
            ...res.data
          }

          // 初始化回显适用年份
          if (this.dataForm.years != '9999') {
            this.suitYears = this.dataForm.years.split(',')
          }

          // 查询种植养殖品种列表
          this.getPlantTypes(true)

          // 初始化附件信息
          if (res.data.attachments) {
            this.fileList = this._.map(res.data.attachments.split(','), v => {
              return {
                name: v.slice(v.lastIndexOf('/') + 1),
                url: v
              }
            })
          }
        })
      },
      // 查询种植养殖品种列表
      getPlantTypes (init = false) {
        if (!init) {
          this.dataForm.plantTypeId = ''
          this.dataForm.coefficient = ''
          this.dataForm.carbonRate = ''
          this.dataForm.factor = ''
        }
        this.plantTypeList = []
        if (this.dataForm.landTypeId) {
          this.$http.get(`basic/plantculturetype/allType?landType=${this.dataForm.landTypeId}&carbonType=0`).then(({ data: res }) => {
            if (res.code !== 0) {
              return this.$message.error(res.msg)
            }
            this.plantTypeList = res.data
          })
        }
      },
      getYears () {
        let currentYear = new Date().getFullYear()
        return this._.range(currentYear - 9, currentYear + 1).map(v => String(v))
      },
      yearChange (v) {
        if (!v) {
          this.dataForm.years = this.suitYears.join(',')
        }
      },
      // 上传成功后，向附件列表中添加新上传的附件
      handleSuccess (response, file, fileList) {
        this.fileList = fileList
      },
      // 删除附件
      handleRemove (file, fileList) {
        this.fileList = fileList
      },
      // 上传文件数超出限制
      handleExceed (files, fileList) {
        this.$message.warning(`当前限制选择 10 个文件，本次选择了 ${files.length}个文件，共选择了 ${files.length + fileList.length} 个文件`)
      },
      // 附件预览
      handlePreview (file) {
        const url = file.url || file.response.data.src
        window.open(url)
      },
      // 表单提交
      dataFormSubmitHandle: debounce(function () {
        this.$refs['dataForm'].validate((valid) => {
          if (!valid) {
            return false
          }
          this.dataForm.attachments = this._.map(this.fileList, v => v.url || v.response.data.src).join(',')
          this.$http[!this.dataForm.id ? 'post' : 'put']('/carbonsink/carbonsinkmodel/', this.dataForm).then(({ data: res }) => {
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
      }, 1000, {
        'leading': true,
        'trailing': false
      })
    },
    watch: {
      suitYears (values) {
        this.dataForm.years = values.join(',')
      }
    }
  }
</script>
