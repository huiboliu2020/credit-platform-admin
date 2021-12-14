<!-- 宅基地所有权人信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item style="width: 240px">
        <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.homesteadCode" placeholder="所有权人代码" clearable/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.houseCode" placeholder="所有权人姓名" clearable/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.houseCode" placeholder="代表人证件号码" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="所有权性质" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="是否成立村集体经济组织" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
      </el-form-item>
      <el-form-item>
        <el-button @click="getDataList()">{{ $t('query') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" style="width: 100%;">
      <el-table-column prop="village_name" label="所有权人代码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_intent_class_desc" label="区域代码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_intent_type_desc" label="所有权人名称" header-align="center" align="center" width="190px"/>
      <el-table-column prop="resource_village_seq_code" label="所有权性质" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_name" label="代表人姓名" header-align="center" align="center" width="190px"/>
      <el-table-column prop="total_area2" label="代表人证件类型" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area2" label="代表人证件号码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="代表人联系电话" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="代表人通讯地址" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="代表人邮政编码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="是否成立农村集体经济组织" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="数据来源" header-align="center" align="center"></el-table-column>
    </el-table>
    <el-pagination
            :current-page="page"
            :page-sizes="[10, 20, 50, 100]"
            :page-size="limit"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="pageSizeChangeHandle"
            @current-change="pageCurrentChange">
    </el-pagination>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'

  export default {
    mixins: [mixinViewModule],
    data () {
      return {
        mixinViewModuleOptions: {
          getDataListURL: 'business/resourcePage',
          getDataListIsPage: true,
        },
        dataForm: {
          regionId: localStorage.userRegionId,
          resourceClass: '', // 资源种类
          homesteadCode: '', // 宅基地代码
          houseCode: '', // 农民房屋代码
        }
      }
    },
    methods: {
      pageCurrentChange (page) {
        this.pageCurrentChangeHandle(page, 10000)
      }
    }
  }
</script>
