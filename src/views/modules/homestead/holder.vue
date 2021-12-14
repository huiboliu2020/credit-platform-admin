<!-- 宅基地使用权人信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item style="width: 240px">
        <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.homesteadCode" placeholder="使用权人代码" clearable/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.houseCode" placeholder="宅基地代码" clearable/>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.houseCode" placeholder="农民房屋代码" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="证件类型" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
      </el-form-item>
      <el-form-item>
        <ren-select placeholder="权利人类型" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
      </el-form-item>
      <el-form-item>
        <el-button @click="getDataList()">{{ $t('query') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" style="width: 100%;">
      <el-table-column prop="village_name" label="使用权人代码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_intent_class_desc" label="不动产单元号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_intent_type_desc" label="宅基地代码" header-align="center" align="center" width="190px"/>
      <el-table-column prop="resource_village_seq_code" label="农民房屋代码" header-align="center" align="center"></el-table-column>
      <el-table-column prop="resource_name" label="权利人名称" header-align="center" align="center" width="190px"/>
      <el-table-column prop="total_area2" label="不动产权证号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area2" label="证件类型" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="证件号" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="发证机关" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="权利人类型" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="是否农村集体经济组织成员" header-align="center" align="center"></el-table-column>
      <el-table-column prop="idle_area_ratio" label="户口类型" header-align="center" align="center"></el-table-column>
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
