<!-- 经营主体 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" size="small" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 200px">
          <region-treeselect v-model="dataForm.regionId" placeholder="地区" size="small" :level="3"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.businessName" placeholder="主体全称" clearable style="width: 180px"/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="主体类型" dict-type="business_type" v-model="dataForm.businessType" clearable style="width: 140px"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.legalPersonName" placeholder="法人姓名" clearable style="width: 120px"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.phone" placeholder="联系人电话" clearable style="width: 140px"/>
        </el-form-item>
        <el-form-item label="成立日期：" style="margin-left: 15px">
          <el-date-picker v-model="establishDates" @change="establishDateChange" type="monthrange" value-format="yyyy-MM"
                          range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" :max-height="tableMaxHeight">
        <el-table-column label="地区" header-align="center" align="center" min-width="180px" show-tooltip-when-overflow>
          <template slot-scope="scope">{{scope.row.province_name}}/{{scope.row.city_name}}/{{scope.row.county_name}}</template>
        </el-table-column>
        <el-table-column prop="business_name" label="主体全称" header-align="center" align="center" width="200px" show-tooltip-when-overflow/>
        <el-table-column prop="business_type_desc" label="主体类型" header-align="center" align="center" width="130px"/>
        <el-table-column prop="business_license" label="统一社会信用代码" header-align="center" align="center" width="180px"/>
        <el-table-column prop="legal_person_name" label="法人姓名" header-align="center" align="center" width="140px"/>
        <el-table-column prop="phone" label="联系电话" header-align="center" align="center" width="120px" show-tooltip-when-overflow/>
        <el-table-column prop="operate_status_desc" label="经营状态" header-align="center" align="center" width="120px"/>
        <el-table-column prop="demonstration_level_desc" label="示范级别" header-align="center" align="center"/>
        <el-table-column prop="enterprise_category" label="工商企业类型" header-align="center" align="center" width="200px"/>
        <el-table-column prop="addr" label="地址" header-align="center" align="center" width="220px" show-tooltip-when-overflow/>
        <el-table-column prop="establish_date" label="成立日期" header-align="center" align="center" width="100px"/>
        <el-table-column prop="operate_end_date" label="经营期限" header-align="center" align="center" width="100px"/>
        <el-table-column prop="reg_capital_amt" label="注册资金" header-align="center" align="center" min-width="140px">
          <template slot-scope="scope">{{(scope.row.reg_capital_amt/1000000).toFixed(2)}}万{{scope.row.reg_capital_unit_desc}}</template>
        </el-table-column>
        <el-table-column prop="business_scope" label="经营范围" header-align="center" align="center" show-tooltip-when-overflow width="240px"/>
      </el-table>
      <el-pagination :current-page="page" :page-sizes="[10, 20, 50, 100]" :page-size="limit" :total="total"
                     layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle" @current-change="pageCurrentChange">
      </el-pagination>
    </div>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'

  export default {
    mixins: [mixinViewModule],
    data() {
      return {
        mixinViewModuleOptions: {
          getDataListURL: 'business/businessEntityPage',
          getDataListIsPage: true,
        },
        tableMaxHeight: 0, // 表格最大高度
        dataForm: {
          regionId: localStorage.userRegionId, // 地区
          businessName: '', // 主体名称
          businessType: '', // 主体类型
          legalPersonName: '', // 法人姓名
          phone: '', // 联系人电话
          startDate: '', // 成立日期开始
          endDate: '', // 成立日期结束
        },
        establishDates: [], // 成立日期范围
      }
    },
    mounted() {
      this.$nextTick(() => {
        this.tableMaxHeight = (this.$refs.onlineContainer.parentElement.offsetHeight - 150) + "px";
      })
    },
    methods: {
      pageCurrentChange(page) {
        this.pageCurrentChangeHandle(page, 10000)
      },
      // 成立日期改变
      establishDateChange(values) {
        this.dataForm.startDate = values ? values[0] : ''
        this.dataForm.endDate = values ? values[1] : ''
      }
    }
  }
</script>
