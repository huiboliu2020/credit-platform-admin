<!-- 农户基础信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 240px">
          <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.fname" placeholder="姓名" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.idnumber" placeholder="身份证号" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.phone" placeholder="联系方式" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
<!--        <el-form-item>-->
<!--          <el-button type="primary" @click="exportHandle()">{{ $t('export') }}</el-button>-->
<!--        </el-form-item>-->
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" :max-height="tableMaxHeight">
        <el-table-column prop="traceability_code" label="溯源编码" header-align="center" align="center" width="170px"/>
<!--          <template slot-scope="scope">-->
<!--            1001007{{testText(scope.row.idnumber)}}-->
<!--          </template>-->
<!--        </el-table-column>-->
        <el-table-column prop="village_name" label="地区" header-align="center" align="center" width="170px" show-overflow-tooltip>
          <template slot-scope="scope">
            <template v-if="scope.row.village_id != '-9999'">{{scope.row.village_name}}</template>
            <template v-else-if="scope.row.town_id != '-9999'">{{scope.row.town_name}}</template>
            <template v-else-if="scope.row.county_id != '-9999'">{{scope.row.county_name}}</template>
            <template v-else-if="scope.row.city_id != '-9999'">{{scope.row.city_name}}</template>
            <template v-else>{{scope.row.province_name}}</template>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="地址" header-align="center" align="center" width="170px" show-overflow-tooltip/>
        <el-table-column prop="type_desc" label="农户类型" header-align="center" align="center"></el-table-column>
        <el-table-column prop="fname" label="农户姓名" header-align="center" align="center"></el-table-column>
        <el-table-column prop="relationship_desc" label="与户主关系" header-align="center" align="center"></el-table-column>
        <el-table-column prop="phone" label="联系方式" header-align="center" align="center" width="110px"/>
        <el-table-column prop="sex_desc" label="性别" header-align="center" align="center" width="60px"/>
        <el-table-column prop="idnumber" label="身份证号" header-align="center" align="center" width="180px"/>
        <el-table-column prop="nation" label="民族" header-align="center" align="center"></el-table-column>
        <el-table-column prop="contracted_land_area2" label="承包地确权面积（亩）" header-align="center" align="center" width="130px"/>
        <el-table-column prop="homestead_area1" label="宅基地使用面积（㎡）" header-align="center" align="center" width="130px"/>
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
          getDataListURL: 'business/farmerPage',
          getDataListIsPage: true,
          exportURL: 'business/farmerExport'
        },
        tableMaxHeight: 0, // 表格最大高度
        dataForm: {
          regionId: localStorage.userRegionId, // 地区
          fname: '', // 姓名
          idnumber: '', // 身份证号
          phone: '', // 联系方式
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
      testText(data){
        if (data != null && data != '' && data.length > 10) {
          let value = data.substring(0,6)+data.substring(data.length - 4);
          return value;
        }else{
          return '';
        }
      },
      catQRCode(row) {
        var params = qs.stringify({
          token: Cookies.get('token'),
          farmer_id: row.farmer_id
        })
        this.dialogImageUrl = `${window.SITE_CONFIG.apiURL}`+'business/getQRCode?'+`${params}`;
        this.dialogVisible = true;
      },
    }
  }
</script>
