<!-- 宅基地信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item style="width: 240px">
        <region-treeselect v-model="dataForm.regionId" placeholder="地区" clearable/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.homesteadCode" placeholder="宅基地代码" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="是否超占" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="宅基地取得方式" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="是否发证" dict-type="resource_class" v-model="dataForm.resourceClass" clearable style="width: 130px"/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="数据来源" dict-type="resource_class" v-model="dataForm.resourceClass" clearable style="width: 130px"/>
      </el-form-item>
      <el-form-item>
        <el-button @click="getDataList()">{{ $t('query') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" style="width: 100%;">
      <el-table-column prop="village_name" label="宅基地代码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_intent_class_desc" label="宅基地批准面积（㎡）" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_intent_type_desc" label="是否超占" header-align="center" align="center" width="190px"/>
      <el-table-column prop="resource_village_seq_code" label="超占面积（㎡）" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_name" label="宅基地取得方式" header-align="center" align="center" width="190px"/>
      <el-table-column prop="total_area2" label="宅基地取得时间" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area2" label="是否发证" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="证书号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="发证单位" header-align="center" align="center"></el-table-column>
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
