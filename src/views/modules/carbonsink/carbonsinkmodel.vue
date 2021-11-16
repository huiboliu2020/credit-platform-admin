<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="mod-dischargemodel__dischargemodel}">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item>
          <ren-select dict-type="land_type" v-model="dataForm.landTypeId" placeholder="选择用地类型"></ren-select>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.modelName" placeholder="测算模型名称" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button v-if="$hasPermission('carbonsink:carbonsinkmodel:save')" type="primary" @click="addOrUpdateHandle()">{{ $t('add') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" style="width: 100%;">
        <el-table-column prop="modelName" label="测算模型名称" header-align="center" align="center"></el-table-column>
        <el-table-column prop="landTypeId" label="用地类型" header-align="center" align="center">
          <template slot-scope="scope">{{$getDictLabel('land_type',scope.row.landTypeId)}}</template>
        </el-table-column>
        <el-table-column prop="plantTypeName" label="种植/养殖品种" header-align="center" align="center"></el-table-column>
        <el-table-column prop="years" label="适用年份" header-align="center" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.years == '9999'">长期</span>
            <span v-else v-for="item in scope.row.years.split(',')" style="margin-right: 10px; display: inline-block">{{item}}年</span>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="计算方法说明" header-align="center" align="center"></el-table-column>
        <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
          <template slot-scope="scope">
            <el-button v-if="$hasPermission('carbonsink:carbonsinkmodel:update')" type="text" size="small" @click="addOrUpdateHandle(scope.row.id)">{{
              $t('update') }}
            </el-button>
            <el-button v-if="$hasPermission('carbonsink:carbonsinkmodel:delete')" type="text" size="small" @click="deleteHandle(scope.row.id)">{{
              $t('delete') }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
              :current-page="page"
              :page-sizes="[10, 20, 50, 100]"
              :page-size="limit"
              :total="total"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="pageSizeChangeHandle"
              @current-change="pageCurrentChangeHandle">
      </el-pagination>
      <!-- 弹窗, 新增 / 修改 -->
      <add-or-update v-if="addOrUpdateVisible" ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    </div>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'
  import AddOrUpdate from './carbonsinkmodel-add-or-update'

  export default {
    mixins: [mixinViewModule],
    data () {
      return {
        mixinViewModuleOptions: {
          getDataListURL: '/carbonsink/carbonsinkmodel/page',
          getDataListIsPage: true,
          exportURL: '/carbonsink/carbonsinkmodel/export',
          deleteURL: '/carbonsink/carbonsinkmodel',
        },
        dataForm: {
          id: '',
          landTypeId: '',
          modelName: ''
        }
      }
    },
    components: {
      AddOrUpdate
    }
  }
</script>
