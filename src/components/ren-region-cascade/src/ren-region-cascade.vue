<template>
	<div class="town-village">
		<el-form :model="addForm" size="small" :rules="dataRule1" ref="addForm" :label-width="$i18n.locale === 'en-US' ? '120px' : '120px'">
			<el-col :span="8">
				<el-form-item label="省份" prop="province">
					<el-select :disabled="isDisable" v-model="addForm.province" placeholder="请选择" @change="provinceChanged" clearable>
						<el-option v-for="item in provinces" :key="item.id" :label="item.name" :value="item.id">
						</el-option>
					</el-select>
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-form-item label="地市" prop="city">
					<el-select :disabled="isDisable" v-model="addForm.city" placeholder="请选择" @change="cityChanged" clearable>
						<el-option v-for="item in citys" :key="item.id" :label="item.name" :value="item.id">
						</el-option>
					</el-select>
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-form-item label="区县" prop="county">
					<el-select :disabled="isDisable" v-model=" addForm.county"
				 placeholder="请选择" @change="countyChanged" clearable>
					<el-option v-for="item in countys" :key="item.id" :label="item.name" :value="item.id">
					</el-option>
					</el-select>
				</el-form-item>
			</el-col>
		</el-form>
	</div>
</template>
<script type="text/javascript">
	//import townVillage from '../../../static/json/townVillage.json'
	export default {
		name: 'RenRegionCascade',
		props: {
		  isDisable: Boolean,
			provinceCode: {
				type: String,
				default: ''
			},
			cityCode: {
				type: String,
				default: ''
			},
			countyCode: {
				type: String,
				default: ''
			}
		},
		created() {
			//this.towns = townVillage.towns
		},
		computed: {
			dataRule1() {
				return {
					province: [{
						required: true,
						message: this.$t('validate.required'),
						trigger: 'blur'
					}],
					city: [{
						required: true,
						message: this.$t('validate.required'),
						trigger: 'blur'
					}],
					county: [{
						required: true,
						message: this.$t('validate.required'),
						trigger: 'blur'
					}]
				}
			}
		},
		mounted() {
			this.getProvince('0');
			this.addForm.province = this.provinceCode
			this.provinceChanged(this.provinceCode)
			this.addForm.city = this.cityCode
			this.cityChanged(this.cityCode)
			this.addForm.county = this.countyCode
		},
		data() {
			return {
				loadingVillage: false,
				provinces: [],
				citys: [],
				countys: [],
				addForm: {
					province: '',
					city: '',
					county: ''
				}
			}
		},
		methods: {
			init(province, city, county) {
				//console.log("province:" + province)
				//console.log("city:" + city)
				//console.log("county:" + county)
				this.addForm.province = province
				this.getCity(province)
				this.addForm.city = city
				this.getCounty(city)
				this.addForm.county = county
			},
			//子组件校验，传递到父组件
			validateForm() {
				let flag = null
				this.$refs['addForm'].validate(valid => {
					if (valid) {
						flag = true
					} else {
						flag = false
					}
				})
				return flag
			},
			getProvince(pid) {
				return this.$http.get('/sys/region/list?pid=' + pid).then(({
					data: res
				}) => {
					if (res.code !== 0) {
						return this.$message.error(res.msg)
					}
					this.provinces = res.data
				}).catch(() => {})
			},
			getCity(pid) {
				return this.$http.get('/sys/region/list?pid=' + pid).then(({
					data: res
				}) => {
					if (res.code !== 0) {
						return this.$message.error(res.msg)
					}
					this.citys = res.data
				}).catch(() => {})
			},
			getCounty(pid) {
				return this.$http.get('/sys/region/list?pid=' + pid).then(({
					data: res
				}) => {
					if (res.code !== 0) {
						return this.$message.error(res.msg)
					}
					this.countys = res.data
				}).catch(() => {})
			},
			provinceChanged(pid) {
				if (pid !== '') {
					this.loadingCity = true
					this.citys = []
					this.addForm.city = ''
					this.getCity(pid);
				} else {
					this.citys = []
					this.addForm.city = ''
				}
				this.$emit('selectChange', this.addForm.province, this.addForm.city, this.addForm.county)
			},
			cityChanged(pid) {
				if (pid !== '') {
					this.loadingCounty = true
					this.countys = []
					this.addForm.county = ''
					this.getCounty(pid);
				} else {
					this.countys = []
					this.addForm.county = ''
				}
				this.$emit('selectChange', this.addForm.province, this.addForm.city, this.addForm.county)
			},
			countyChanged(pid) {
				this.$emit('selectChange', this.addForm.province, this.addForm.city, this.addForm.county)
			}
			// villageChanged(pid) {
			// 	this.$emit('selectChange', this.addForm.town, this.addForm.village)
			// }
		}
	}
</script>
