<template>
  <el-card shadow="never" class="aui-card--fill">
    <el-form :inline="true" :model="dataForm" label-width="85px">
      <el-form-item label="区域名称：">
        <el-input :value="dataForm.regionName"></el-input>
      </el-form-item>
      <el-form-item label="年份：">
        <el-date-picker v-model="dataForm.year" value-format="yyyy" type="year" placeholder="请选择年份" :clearable="false" @change="queryData"/>
      </el-form-item>
    </el-form>
    <el-tabs v-model="activeName" type="border-card" style="height: calc(100vh - 225px)">
      <el-tab-pane label="经营主体/农户详细" name="mainDetail">
        <el-form :inline="true" :model="dataForm" @keyup.enter.native="queryDataListWithSum" size="small">
          <el-form-item>
            <ren-select dict-type="front_user_type" v-model="dataForm.frontUserType" placeholder="主体类型" clearable/>
          </el-form-item>
          <el-form-item>
            <el-input placeholder="主体名称" v-model="dataForm.realName"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button @click="queryDataListWithSum">{{ $t('query') }}</el-button>
          </el-form-item>
        </el-form>
        <el-table v-loading="dataListLoading" :data="dataList" show-summary :summary-method="getSummaries"
                  border @selection-change="dataListSelectionChangeHandle" style="width: 100%;">
          <el-table-column prop="regionName" label="区域姓名" header-align="center" align="center"/>
          <el-table-column prop="frontUserType" label="主体类型" header-align="center" align="center">
            <template slot-scope="scope">{{$getDictLabel('front_user_type',scope.row.frontUserType)}}</template>
          </el-table-column>
          <el-table-column prop="realName" label="经营主体名称" header-align="center" align="center"/>
          <el-table-column prop="contacts" label="联系人" header-align="center" align="center"/>
          <el-table-column prop="mobile" label="手机号码" header-align="center" align="center"/>
          <el-table-column prop="carbonSink" label="碳汇量（t）" header-align="center" align="center"/>
          <el-table-column prop="carbonDischarge" label="碳排放（t）" header-align="center" align="center"/>
        </el-table>
        <el-pagination :current-page="page" :page-sizes="[10, 20, 50, 100]" :page-size="limit" :total="total"
                       layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle" @current-change="pageCurrentChangeHandle">
        </el-pagination>
      </el-tab-pane>
      <el-tab-pane label="碳源详细" name="carbonDetail">
        <el-row>
          <el-col :span="10" :offset="1">
            <h4>碳汇量(t)：</h4>
            <el-table :data="carbonSourceData" border style="width: 100%">
              <el-table-column prop="landType" label="碳汇源" header-align="center" align="center">
                <template slot-scope="scope">{{$getDictLabel('land_type',scope.row.landType)}}</template>
              </el-table-column>
              <el-table-column prop="carbonSink" label="碳汇量（t/年）" header-align="center" align="center"/>
            </el-table>
          </el-col>
          <el-col :span="10" :offset="2">
            <h4>碳排放量(t)：</h4>
            <el-table :data="carbonSourceData" border style="width: 100%">
              <el-table-column prop="landType" label="碳排放源" header-align="center" align="center">
                <template slot-scope="scope">{{$getDictLabel('land_type',scope.row.landType)}}</template>
              </el-table-column>
              <el-table-column prop="carbonDischarge" label="碳排放量（t/年）" header-align="center" align="center"/>
            </el-table>
          </el-col>
        </el-row>
      </el-tab-pane>
    </el-tabs>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'

  export default {
    mixins: [mixinViewModule],
    data () {
      return {
        mixinViewModuleOptions: {
          createdIsNeed: false,
          getDataListURL: '/carbondetail/carbondetail/page',
          getDataListIsPage: true
        },
        dataForm: {
          regionId: '0',  // 区划id
          regionName: '', // 区划名称
          year: '', // 查询年份
          frontUserType: '', // 主体类型
          realName: '', // 主体名称
        },
        activeName: 'mainDetail', // 当前激活的tab页
        carbonSourceData: [], // 碳源详情列表数据
        dataListSum: {}, // 经营主体列表碳排放和碳汇合计
      }
    },
    created () {
      this.dataForm.regionId = this.$route.params.regionId || '0'
      this.dataForm.regionName = this.$route.params.regionName || ''
      this.dataForm.year = this.$route.params.year || String(new Date().getFullYear())
      this.queryData()
    },
    methods: {
      queryData () {
        // 查询区域主体信息列表
        this.queryDataListWithSum()
        // 查询碳源详情列表
        this.queryCarbonDetails()
      },
      queryDataListWithSum () {
        let url = `/carbondetail/carbondetail/getUserDetailSum?regionId=${this.dataForm.regionId}&year=${this.dataForm.year}` +
          `&frontUserType=${this.dataForm.frontUserType}&realName=${this.dataForm.realName}`
        this.$http.get(url).then(({ data: res }) => {
          if (res.code == 0) {
            this.dataListSum = res.data
          }
        }).then(() => {
          // 查询区域主体信息列表
          this.getDataList()
        })
      },
      // 查询每类用地类型碳源详情
      queryCarbonDetails () {
        let url = `/carbondetail/carbondetail/queryCarbonDetails?regionId=${this.dataForm.regionId}&year=${this.dataForm.year}`
        this.$http.get(url).then(({ data: res }) => {
          if (res.code == 0) {
            this.carbonSourceData = res.data
          }
        })
      },
      // 经营主体列表合计
      getSummaries (param) {
        let sum = ['', '', '', '', '合计', 0, 0]
        sum[5] = this._.round(this.dataListSum.carbonSink || 0, 2)
        sum[6] = this._.round(this.dataListSum.carbonDischarge || 0, 2)
        return sum
      }
    }
  }
</script>
