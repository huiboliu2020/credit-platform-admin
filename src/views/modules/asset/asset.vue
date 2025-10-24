<!-- 农村资产基础信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 240px">
          <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.assetCode" placeholder="资产编号" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" :max-height="tableMaxHeight">
        <el-table-column  prop="traceability_code" label="溯源编码" header-align="center" align="center" width="230px"/>
<!--          <template slot-scope="scope">-->
<!--            1001008{{scope.row.asset_code}}-->
<!--          </template>-->
<!--        </el-table-column>-->
        <el-table-column prop="village_name" label="所属区划" header-align="center" align="center">
          <template slot-scope="scope">
            <template v-if="scope.row.village_id != '-9999'">{{scope.row.village_name}}</template>
            <template v-else-if="scope.row.town_id != '-9999'">{{scope.row.town_name}}</template>
            <template v-else-if="scope.row.county_id != '-9999'">{{scope.row.county_name}}</template>
            <template v-else-if="scope.row.city_id != '-9999'">{{scope.row.city_name}}</template>
            <template v-else>{{scope.row.province_name}}</template>
          </template>
        </el-table-column>
        <el-table-column prop="asset_village_seq_code" label="资产编号" header-align="center" align="center" width="120px"/>
        <el-table-column prop="asset_name" label="资产名称" header-align="center" align="center"></el-table-column>
        <el-table-column prop="asset_class_desc" label="资产种类" header-align="center" align="center"></el-table-column>
        <el-table-column prop="asset_category_desc" label="资产类别" header-align="center" align="center" width="140px"/>
        <el-table-column prop="buy_time" label="购置时间" header-align="center" align="center">
          <template slot-scope="scope">{{scope.row.buy_time.substr(0, 10)}}</template>
        </el-table-column>
        <el-table-column prop="life_cycle_months" label="预计使用" header-align="center" align="center"></el-table-column>
        <el-table-column prop="asset_init_value_amt" label="资产原值" header-align="center" align="center" :formatter="elMoneyFormatter"/>
        <el-table-column prop="asset_net_value_amt" label="净值" header-align="center" align="center" :formatter="elMoneyFormatter"/>
        <el-table-column prop="init_import_desc" label="初始资产" header-align="center" align="center"></el-table-column>
        <el-table-column prop="active_desc" label="资产状态" header-align="center" align="center"></el-table-column>
        <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="catQRCode(scope.row)">二维码</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination :current-page="page" :page-sizes="[10, 20, 50, 100]" :page-size="limit" :total="total"
              layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle" @current-change="pageCurrentChange">
      </el-pagination>
      <el-dialog :visible.sync="dialogVisible" width="450px">
        <img width="400px" height="400px" :src="dialogImageUrl" alt="">
      </el-dialog>
    </div>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'
  import qs from "qs";
  import Cookies from "js-cookie";

  export default {
    mixins: [mixinViewModule],
    data () {
      return {
        mixinViewModuleOptions: {
          getDataListURL: 'business/assetPage',
          getDataListIsPage: true,
        },
        tableMaxHeight: 0, // 表格最大高度
        dataForm: {
          regionId: localStorage.userRegionId, // 地区
          assetCode: '' // 资产编号
        },
        dialogImageUrl: '',
        dialogVisible: false
      }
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
      catQRCode(row) {
        var params = qs.stringify({
          token: Cookies.get('token'),
          page_type: 'asset_code',
          asset_code: row.asset_code
        })
        this.dialogImageUrl = `${window.SITE_CONFIG.apiURL}` + 'business/getQRCodeCommon?' + `${params}`;
        this.dialogVisible = true;
      },
    }
  }
</script>
