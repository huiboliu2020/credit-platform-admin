<!-- 农户基础信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-table :data="dataList" border>
        <el-table-column label="溯源编码" header-align="center" align="center" width="170px">
          <template slot-scope="scope">
            1001007{{testText(scope.row.idnumber)}}
          </template>
        </el-table-column>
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
      </el-table>
    </div>
  </el-card>
</template>

<script>

  export default {
    data () {
      return {
        mixinViewModuleOptions: {
          getDataListURL: 'business/farmerPage',
        },
        dataList: [],
        dataForm: {
          farmer_id:this.$route.query.farmer_id
        },
        token:this.$route.query.token
      }
    },
    mounted() {
    },
    created () {
      console.log(this.token,'token')
      console.log(this.dataForm,'form')
      this.$http.get('/business/getQRresult',{params:this.dataForm,
        headers: { 'token1': this.token }}).then(({ data: res }) => {
        if (res.code !== 0) {
          return this.$message.error(res.msg)
        }
        this.dataList = res.data.list
        this.total = 0
      }).catch(() => {
      })
    },
    methods: {
      testText(data){
        if (data != null && data != '' && data.length > 10) {
          let value = data.substring(0,6)+data.substring(data.length - 4);
          return value;
        }else{
          return '';
        }
      }
    }
  }
</script>
