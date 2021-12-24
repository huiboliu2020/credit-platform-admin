<!-- 农村资源基础信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 240px">
          <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>
        </el-form-item>
        <el-form-item>
          <el-date-picker v-model="dataForm.createMonths" value-format="yyyyMM" type="month" placeholder="添加年月" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="资源种类" dict-type="resource_class" v-model="dataForm.resourceClass" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.resourceName" placeholder="资源名称" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" :max-height="tableMaxHeight">
        <el-table-column prop="village_name" label="所属区划" header-align="center" align="center">
          <template slot-scope="scope">
            <template v-if="scope.row.village_id != '-9999'">{{scope.row.village_name}}</template>
            <template v-else-if="scope.row.town_id != '-9999'">{{scope.row.town_name}}</template>
            <template v-else-if="scope.row.county_id != '-9999'">{{scope.row.county_name}}</template>
            <template v-else-if="scope.row.city_id != '-9999'">{{scope.row.city_name}}</template>
            <template v-else>{{scope.row.province_name}}</template>
          </template>
        </el-table-column>
        <el-table-column prop="resource_intent_class_desc" label="资源种类" header-align="center" align="center"></el-table-column>
        <el-table-column prop="resource_intent_type_desc" label="资源类别" header-align="center" align="center" width="190px"/>
        <el-table-column prop="resource_village_seq_code" label="资源编号" header-align="center" align="center"></el-table-column>
        <el-table-column prop="resource_name" label="资源名称" header-align="center" align="center" width="190px"/>
        <el-table-column prop="total_area2" label="总面积（亩）" header-align="center" align="center"></el-table-column>
        <el-table-column prop="idle_area2" label="剩余面积（亩）" header-align="center" align="center"></el-table-column>
        <el-table-column prop="idle_area_ratio" label="剩余面积占比" header-align="center" align="center"></el-table-column>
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
          getDataListURL: 'business/resourcePage',
          getDataListIsPage: true,
        },
        tableMaxHeight: 0, // 表格最大高度
        dataForm: {
          regionId: localStorage.userRegionId,
          resourceClass: '', // 资源种类
          resourceName: '', // 资源名称
          createMonths: '', // 添加年月
        }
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
      }
    }
  }
</script>
