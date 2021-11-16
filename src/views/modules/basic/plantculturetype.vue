<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="mod-basic__plantculturetype}">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item>
          <ren-select v-model="dataForm.landType" placeholder="用地类型" dict-type="land_type" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.plantOrCultureType" placeholder="种植/养殖品种" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="info" @click="exportHandle()">{{ $t('export') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button v-if="$hasPermission('basic:plantculturetype:save')" type="primary" @click="addOrUpdateHandle()">
            {{ $t('add') }}
          </el-button>
        </el-form-item>
        <el-form-item>
          <el-button v-if="$hasPermission('basic:plantculturetype:delete')" type="danger" @click="deleteHandle()">
            {{ $t('deleteBatch') }}
          </el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle"
                style="width: 100%;">
        <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
        <el-table-column prop="landType" label="用地类型" header-align="center" align="center">
          <template slot-scope="scope">
            <div>{{ $getDictLabel("land_type", scope.row.landType) }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="plantOrCultureType" label="种植/养殖品种" header-align="center"
                         align="center"></el-table-column>
        <el-table-column prop="carbonType" label="碳汇/碳排放" header-align="center" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.carbonType == 0">碳汇</span>
            <span v-else-if="scope.row.carbonType == 1">碳排放</span>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" header-align="center" align="center"></el-table-column>
        <el-table-column prop="remark" label="备注" header-align="center" align="center"></el-table-column>
        <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
          <template slot-scope="scope">
            <el-button v-if="$hasPermission('basic:plantculturetype:update')" type="text" size="small"
                       @click="addOrUpdateHandle(scope.row.id)">{{ $t('update') }}
            </el-button>
            <el-button v-if="$hasPermission('basic:plantculturetype:delete')" type="text" size="small"
                       @click="deleteHandle(scope.row.id)">{{ $t('delete') }}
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
import AddOrUpdate from './plantculturetype-add-or-update'

export default {
  mixins: [mixinViewModule],
  data() {
    return {
      mixinViewModuleOptions: {
        getDataListURL: '/basic/plantculturetype/page',
        getDataListIsPage: true,
        exportURL: '/basic/plantculturetype/export',
        deleteURL: '/basic/plantculturetype',
        deleteIsBatch: true
      },
      dataForm: {
        id: '',
        landType: ''
      }
    }
  },
  components: {
    AddOrUpdate
  }
}
</script>
