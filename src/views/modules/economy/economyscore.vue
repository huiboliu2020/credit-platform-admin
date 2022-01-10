<!-- 农村集体经济发展指数 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 240px">
          <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.villageName" placeholder="村集体名称" clearable/>
        </el-form-item>
        <el-form-item>
          <el-date-picker v-model="dataForm.statTime" value-format="yyyyMMdd" :picker-options="pickerOptions" :editable="false"  placeholder="请选择日期"/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="经济发展评级" dict-type="economy_level" v-model="dataForm.level" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <span style="float: right; margin-top: 12px">单位：分</span>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" @sort-change="dataListSortChangeHandle" :max-height="tableMaxHeight">
        <!--<el-table-column prop="village_name" label="地区" header-align="center" align="center" width="170px" show-overflow-tooltip>
          <template slot-scope="scope">
            <template v-if="scope.row.village_id != '-9999'">{{scope.row.village_name}}</template>
            <template v-else-if="scope.row.town_id != '-9999'">{{scope.row.town_name}}</template>
            <template v-else-if="scope.row.county_id != '-9999'">{{scope.row.county_name}}</template>
            <template v-else-if="scope.row.city_id != '-9999'">{{scope.row.city_name}}</template>
            <template v-else>{{scope.row.province_name}}</template>
          </template>
        </el-table-column>-->
        <el-table-column prop="city_name" label="地区" header-align="center" align="center" width="170px" show-overflow-tooltip/>
        <el-table-column prop="city_county_town_village_name" label="村集体名称" header-align="center" align="center" width="300px" show-overflow-tooltip/>
        <el-table-column prop="village_farmer_score" label="村人口发展指数" sortable="custom" header-align="center" width="150px" align="center" :formatter="toFixedToTwo">
        </el-table-column>
        <el-table-column prop="village_cash_score" label="村资金发展指数" sortable="custom" header-align="center"  width="150px" align="center" :formatter="toFixedToTwo" />
        <el-table-column prop="village_asset_score" label="村资产发展指数" sortable="custom" header-align="center" width="150px" align="center" :formatter="toFixedToTwo" />
        <el-table-column prop="village_liabilities_score" label="村债务指标" sortable="custom" header-align="center" width="175px" align="center" :formatter="toFixedToTwo"  />
        <el-table-column prop="village_income_score" label="村经营收入发展指标" sortable="custom" header-align="center" width="175px" align="center" :formatter="toFixedToTwo"  />
        <el-table-column prop="village_total_score" label="村集体经济发展指数" sortable="custom" header-align="center" width="175px" align="center" :formatter="toFixedToTwo"  />
        <el-table-column prop="village_total_score_level_desc" label="村集体经济发展评级" sortable="custom" header-align="center" width="175px" align="center"/>
      </el-table>
      <el-pagination :current-page="page" :page-sizes="[10, 20, 50, 100]" :page-size="limit" :total="total"
                     layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle" @current-change="pageCurrentChange">
      </el-pagination>
    </div>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'
  import {toFixed} from '@/utils/validate';
  export default {
    mixins: [mixinViewModule],
    data () {
      return {
        mixinViewModuleOptions: {
          getDataListURL: 'business/economyPage',
          getDataListIsPage: true,
        },
        tableMaxHeight: 0, // 表格最大高度
        initTime:'',
        dataForm: {
          regionId: localStorage.userRegionId, // 地区
          villageName: '', // 村集体名称
          statTime: '', // 时间
          level: '', // 评级
        },
        pickerOptions: {
          disabledDate: time => {
           // const date = this.XEUtils.toStringDate(this.dataForm.statTime,'yyyyMMdd').getTime();
           //  return time.getTime() > Date.now();
            return time.getTime() > this.XEUtils.toStringDate(this.initTime,'yyyyMMdd').getTime();
          }
        },
      }
    },
    created() {
      this.getDataList();
    },
    mounted() {
      this.$nextTick(() => {
        this.tableMaxHeight = (this.$refs.onlineContainer.parentElement.offsetHeight - 150) + "px";
      })
    },
    methods: {
      pageCurrentChange (page) {
        this.pageCurrentChangeHandle(page, 10000)
      },
      init(){
        this.$http.get(
            "business/getMaxStatTime"
        ).then(({ data: res }) => {
          if (res.code == 0) {
            this.dataForm.statTime = res.data;
            this.initTime = res.data;
          }
        }).catch(() => {
        })
      },
      getDataList: function () {
        this.page = 1
        if(!this.dataForm.statTime){
          this.init();
        }
        this.query()
      },
      disabledDate(time) {
        return time.getTime() > Date.now();
      }
    }
  }
</script>
