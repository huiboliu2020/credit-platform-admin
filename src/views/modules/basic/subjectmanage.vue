<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="mod-basic__subjectmanage}">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item>
          <el-date-picker
              v-model="dataForm.year"
              type="year"
              value-format="yyyy"
              placeholder="选择年份">
          </el-date-picker>
        </el-form-item>
        <el-form-item style="width:250px;">
          <region-select v-model="dataForm.regionId" @change="regionChange" clearable></region-select>
        </el-form-item>
        <el-form-item>
          <ren-select dict-type="front_user_type" v-model="dataForm.userType" style="width: 100%"
                      placeholder="农户类型"></ren-select>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.userName" placeholder="法人/户主姓名"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetPage()">重置</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle"
                style="width: 100%;">
        <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
        <el-table-column prop="regionName" label="区域名称" header-align="center" align="center"></el-table-column>
        <el-table-column prop="frontUserType" label="主体类型" header-align="center" align="center">
          <template slot-scope="scope">
            {{ $getDictLabel("front_user_type", scope.row.frontUserType) }}
          </template>
        </el-table-column>
        <el-table-column prop="realName" label="法人/户主姓名" header-align="center"
                         align="center"></el-table-column>
        <el-table-column prop="cardNo" label="身份证号/统一社会信用代码" header-align="center"
                         align="center">
        </el-table-column>
        <el-table-column prop="socialCreditCode" label="身份证号/统一社会信用代码" header-align="center"
                         align="center">
        </el-table-column>
        <el-table-column prop="mobile" label="手机号码" header-align="center" align="center"></el-table-column>
        <el-table-column prop="carbonSink" label="碳汇量(t)" header-align="center" align="center"></el-table-column>
        <el-table-column prop="carbonDischarge" label="碳排放量(t)" header-align="center" align="center"></el-table-column>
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
    </div>
  </el-card>
</template>

<script>
import mixinViewModule from '@/mixins/view-module'
import regionSelect from '@/components/region-treeselect/src/region-treeselect'

export default {
  mixins: [mixinViewModule],
  data() {
    return {
      mixinViewModuleOptions: {
        getDataListURL: '/basic/subjectmanage/page',
        getDataListIsPage: true,
      },
      dataForm: {
        id: '',
        year: '',
        regionId: '',
        userType: ''
      },
      regionName: '',
      hasChildArea: ''
    }
  },
  components: {
    regionSelect
  },
  methods: {
    resetPage() {
      this.dataForm = {
        id: '',
        year: '',
        regionId: '',
        userType: ''
      }
      this.getDataList()
    },
    regionChange({regionId, regionName, hasChildren}) {
      this.dataForm.regionId = regionId;
      this.regionName = regionName;
      this.hasChildArea = hasChildren;
    },
  }
}
</script>
