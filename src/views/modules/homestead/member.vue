<!-- 户内成员信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 240px">
<!--          <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>-->
          <el-select v-model="dataForm.regionId" placeholder="地区">
            <el-option label="南高村" value="130503100226"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.nhdm" placeholder="农户代码" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.xm" placeholder="姓名" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.zjhm" placeholder="户主证件号码" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="是否集体经济组织成员" dict-type="yes_no" v-model="dataForm.sfbjtjjzzcy" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="exportHandle()">{{ $t('export') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" :max-height="tableMaxHeight">
        <el-table-column prop="nhdm" label="农户代码" header-align="center" align="center" width="210px"/>
        <el-table-column prop="xm" label="姓名" header-align="center" align="center" width="100px" show-tooltip-when-overflow/>
        <el-table-column prop="zjlx_desc" label="证件类型" header-align="center" align="center" width="120px"/>
        <el-table-column prop="zjhm" label="证件号码" header-align="center" align="center" width="180px"/>
        <el-table-column prop="xb_desc" label="性别" header-align="center" align="center"/>
        <el-table-column prop="yhzgx_desc" label="与户主关系" header-align="center" align="center" width="100px" show-tooltip-when-overflow/>
        <el-table-column prop="hklx_desc" label="户口类型" header-align="center" align="center" width="100px"/>
        <el-table-column prop="lxdh" label="联系电话" header-align="center" align="center" width="110px"/>
        <el-table-column prop="hyzk_desc" label="婚姻状况" header-align="center" align="center"></el-table-column>
        <el-table-column prop="sfbjtjjzzcy_desc" label="是否本集体经济组织成员" header-align="center" align="center" width="180px"/>
        <el-table-column prop="sjly_desc" label="数据来源" header-align="center" align="center" width="220px" show-tooltip-when-overflow/>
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
          getDataListURL: 'business/homesteadMemberPage',
          getDataListIsPage: true,
          exportURL: '/business/homesteadMemberExport',
        },
        tableMaxHeight: 0, // 表格最大高度
        dataForm: {
          // regionId: localStorage.userRegionId,
          regionId: '130503100226',
          nhdm: '', // 农户代码
          xm: '', // 姓名
          zjhm: '', // 证件号码
          sfbjtjjzzcy: '', // 是否本集体经济组织成员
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
