<template>
  <el-card shadow="never" class="aui-card--fill">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item style="width: 240px">
        <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
      </el-form-item>
      <el-form-item>
        <el-date-picker v-model="dataForm.statMonths" value-format="yyyyMM" type="month" placeholder="请选择日期"/>
      </el-form-item>
      <el-form-item>
        <el-button @click="getDataList()">{{ $t('query') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" style="width: 100%;">
      <el-table-column label="编制单位" header-align="center" align="center" width="150px" show-overflow-tooltip>
        <template slot-scope="scope">
          <template v-if="scope.row.dim_id == 1">{{scope.row.province_name}}</template>
          <template v-else-if="scope.row.dim_id == 3">{{scope.row.province_name + scope.row.city_name}}</template>
          <template v-else-if="scope.row.dim_id == 7">{{scope.row.province_name + scope.row.city_name + scope.row.county_name}}</template>
          <template v-else-if="scope.row.dim_id == 15">{{scope.row.province_name + scope.row.city_name + scope.row.county_name + scope.row.town_name}}
          </template>
          <template v-else>{{scope.row.province_name + scope.row.city_name + scope.row.county_name + scope.row.town_name + scope.row.village_name}}</template>
        </template>
      </el-table-column>
      <el-table-column label="流动资产合计" header-align="center" align="center">
        <el-table-column prop="years_init_current_asset_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_current_asset_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="农业资产合计" header-align="center">
        <el-table-column prop="years_init_agriculture_asset_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_agriculture_asset_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="长期投资" header-align="center">
        <el-table-column prop="years_init_long_invest_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_long_invest_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="固定资产合计" header-align="center">
        <el-table-column prop="years_init_total_fixed_asset_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_total_fixed_asset_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="无形资产" header-align="center">
        <el-table-column prop="years_init_intangible_asset_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_intangible_asset_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="资产总计" header-align="center">
        <el-table-column prop="years_init_total_asset_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_total_asset_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="流动负债合计" header-align="center">
        <el-table-column prop="years_init_current_liabilities_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_current_liabilities_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="长期负债合计" header-align="center">
        <el-table-column prop="years_init_long_liabilities_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_long_liabilities_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="负债合计" header-align="center">
        <el-table-column prop="years_init_total_liabilities_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_total_liabilities_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="所有者权益合计" header-align="center">
        <el-table-column prop="years_init_owner_equity_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_owner_equity_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
      <el-table-column label="负债和所有者权益总计" header-align="center">
        <el-table-column prop="years_init_liabilities_equity_amt" label="年初数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
        <el-table-column prop="years_end_liabilities_equity_amt" label="年末数" header-align="center" align="center" width="130px"
                         :formatter="elMoneyFormatter"/>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'

  export default {
    mixins: [mixinViewModule],
    data () {
      let date = new Date()
      return {
        mixinViewModuleOptions: {
          getDataListURL: 'business/fundList',
          getDataListIsPage: false,
        },
        dataForm: {
          regionId: localStorage.userRegionId, // 地区
          statMonths: date.getFullYear() + '' + date.getMonth(), // 统计账期，默认前一月
        }
      }
    }
  }
</script>
