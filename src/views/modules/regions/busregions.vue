<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="mod-sys__region">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList(true)">
        <el-form-item>
          <el-button v-if="$hasPermission('regions:busregions:save')" type="primary" @click="addOrUpdateHandle()">{{ $t('add') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" row-key="id" border lazy :load="load" style="width: 100%"
                :tree-props="{children: 'children', hasChildren: 'hasChildren'}" v-if="showList">
        <el-table-column prop="regname" label="区域名称" header-align="center" min-width="180">
          <template slot-scope="scope">{{ scope.row.regname }}</template>
        </el-table-column>
        <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
          <template slot-scope="scope">
            <el-button v-if="$hasPermission('regions:busregions:update')" type="text" size="small" @click="addOrUpdateHandle(scope.row.id)">{{ $t('update') }}
            </el-button>
            <el-button v-if="$hasPermission('regions:busregions:delete')" type="text" size="small" @click="deleteHandle(scope.row.id)">{{ $t('delete') }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 弹窗, 新增 / 修改 -->
      <add-or-update v-if="addOrUpdateVisible" ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    </div>
  </el-card>
</template>

<script>
  import mixinViewModule from '@/mixins/view-module'
  import AddOrUpdate from './busregions-add-or-update'
  import { addDynamicRoute } from '@/router'

  export default {
    mixins: [mixinViewModule],
    data () {
      return {
        mixinViewModuleOptions: {
          getDataListURL: '/regions/busregions/list',
          deleteURL: '/regions/busregions',
          deleteIsBatch: true
        },
        showList: true,
        dataForm: {
          id: '',
          type: '1'
        }
      }
    },
    components: {
      AddOrUpdate
    },
    methods: {
      // 切换年份时刷新当前列表
      refreshDataList() {
        this.getDataList()
        this.showList = false
        this.$nextTick(() => {
          this.showList = true
        })
      },
      load (tree, treeNode, resolve) {
        let url = `/regions/busregions/list?type=2&regionid=${tree.regionid}&year=${this.dataForm.year}`
        this.$http.get(url).then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg)
          }
          resolve(res.data)
        })
      },
      // 新增 / 修改
      addOrUpdateHandle (id) {
        this.addOrUpdateVisible = true
        this.$nextTick(() => {
          if (id === undefined) {
            this.$refs.addOrUpdate.insert = true
          } else {
            this.$refs.addOrUpdate.insert = false
          }
          this.$refs.addOrUpdate.init(id)
        })
      },
      // 子级
      childHandle (row) {
        // 路由参数
        const routeParams = {
          routeName: `${this.$route.name}__${row.id}`,
          title: `${this.$route.meta.title} - ${row.regname}`,
          path: 'regions/carbon-detail',
          params: {
            regionId: row.regionid,
            regionName: row.regname,
            year: this.dataForm.year
          }
        }
        // 动态路由
        addDynamicRoute(routeParams, this.$router)
      }
    }
  }
</script>
<style>
  .el-table td, .el-table th {
    padding: 2px 0;
  }

  .el-table .cell {
    line-height: 35px;
    height: 35px;
  }
</style>
