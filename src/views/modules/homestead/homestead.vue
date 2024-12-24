<!-- 宅基地信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 240px">
          <el-select v-model="dataForm.regionId" placeholder="地区">
            <el-option label="南高村" value="130503100226"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.zjddm" placeholder="宅基地代码" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="是否超占" dict-type="yes_no" v-model="dataForm.sfcz" clearable style="width: 120px"/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="宅基地取得方式" dict-type="homestead_zjdqdfs" v-model="dataForm.zjdqdfs" clearable
                      style="width: 160px"/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="是否发证" dict-type="yes_no" v-model="dataForm.sffz" clearable style="width: 120px"/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="数据来源" dict-type="homestead_sjly" v-model="dataForm.sjly" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="exportHandle()">{{ $t('export') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle"
                :max-height="tableMaxHeight">
        <el-table-column prop="zjddm" label="宅基地代码" header-align="center" align="center" width="220px"/>
        <el-table-column prop="zjdpzmj" label="宅基地批准面积（㎡）" header-align="center" align="center" width="170px"/>
        <el-table-column prop="sfcz_desc" label="是否超占" header-align="center" align="center"/>
        <el-table-column prop="czmj" label="超占面积（㎡）" header-align="center" align="center" width="120px"/>
        <el-table-column prop="zjdqdfs_desc" label="宅基地取得方式" header-align="center" align="center" width="160px"/>
        <el-table-column prop="zjdqdsj" label="宅基地取得时间" header-align="center" align="center" width="160px"/>
        <el-table-column prop="sffz_desc" label="是否发证" header-align="center" align="center"></el-table-column>
        <el-table-column prop="zsh" label="证书号" header-align="center" align="center" width="120px"/>
        <el-table-column prop="fzdw" label="发证单位" header-align="center" align="center" width="150px"/>
        <el-table-column prop="sjly_desc" label="数据来源" header-align="center" align="center" width="220px"
                         show-tooltip-when-overflow/>
      </el-table>
      <el-pagination :current-page="page" :page-sizes="[10, 20, 50, 100]" :page-size="limit" :total="total"
                     layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle"
                     @current-change="pageCurrentChange">
      </el-pagination>
    </div>
  </el-card>
</template>

<script>
import mixinViewModule from '@/mixins/view-module'

export default {
  mixins: [mixinViewModule],
  data () {
    return {
      mixinViewModuleOptions: {
        getDataListURL: 'business/homesteadPage',
        getDataListIsPage: true,
        exportURL: 'business/exportHomestead'
      },
      tableMaxHeight: 0, // 表格最大高度
      dataForm: {
        // regionId: localStorage.userRegionId,
        regionId: '130503100226',
        zjddm: '', // 宅基地代码
        sfcz: '', // 是否超占
        zjdqdfs: '', // 宅基地取得方式
        sffz: '', // 是否发证
        sjly: '', // 数据来源
      }
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.tableMaxHeight = (this.$refs.onlineContainer.parentElement.offsetHeight - 150) + 'px'
    })
  },
  methods: {
    pageCurrentChange (page) {
      this.pageCurrentChangeHandle(page, 10000)
    }
  }
}
</script>
