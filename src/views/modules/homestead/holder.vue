<!-- 宅基地使用权人信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 220px">
<!--          <region-treeselect v-model="dataForm.regionId" placeholder="地区"/>-->
<!--          <el-select v-model="dataForm.regionId" placeholder="地区">-->
<!--            <el-option label="南高村" value="130503100226"></el-option>-->
<!--          </el-select>-->
<!--          <el-cascader v-model="dataForm.regionId" placeholder="地区" :options="options" :show-all-levels="false" clearable @change="handleChange"></el-cascader>-->
          <region-treeselect v-model="dataForm.regionId" placeholder="地区" :yanshi="true"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.shyqrdm" placeholder="使用权人代码" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.zjddm" placeholder="宅基地代码" clearable/>
        </el-form-item>
        <el-form-item style="width: 160px">
          <el-input v-model="dataForm.nmfwdm" placeholder="农民房屋代码" clearable/>
        </el-form-item>
        <el-form-item style="width: 160px">
          <ren-select placeholder="证件类型" dict-type="homestead_cardtype" v-model="dataForm.shyqrdbzjlx" clearable/>
        </el-form-item>
        <el-form-item style="width: 160px">
          <ren-select placeholder="权利人类型" dict-type="homestead_qlrlx" v-model="dataForm.qlrlx" clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="visible = true">{{ $t('export') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle" :max-height="tableMaxHeight">
        <el-table-column prop="traceability_code" label="溯源编码" header-align="center" align="center" width="220px">
<!--          <template slot-scope="scope">-->
<!--            1001014{{scope.row.bdcqzh}}-->
<!--          </template>-->
        </el-table-column>
        <el-table-column prop="shyqrdm" label="使用权人代码" header-align="center" align="center" width="160px"/>
        <el-table-column prop="bdcdyh" label="不动产单元号" header-align="center" align="center" width="150px"/>
        <el-table-column prop="zjddm" label="宅基地代码" header-align="center" align="center" width="130px"/>
        <el-table-column prop="nmfwdm" label="农民房屋代码" header-align="center" align="center" width="160px"/>
        <el-table-column prop="shyqrdbxm" label="权利人名称" header-align="center" align="center" width="120px"/>
        <el-table-column prop="bdcqzh" label="不动产权证号" header-align="center" align="center" width="120px"/>
        <el-table-column prop="shyqrdbzjlx_desc" label="证件类型" header-align="center" align="center" width="120px"/>
        <el-table-column prop="shyqrdbzjhm" label="证件号" header-align="center" align="center" width="170px"/>
        <el-table-column prop="fzjg" label="发证机关" header-align="center" align="center"></el-table-column>
        <el-table-column prop="qlrlx_desc" label="权利人类型" header-align="center" align="center" width="120px"/>
        <el-table-column prop="sfbncjtjjzzcy_desc" label="是否农村集体经济组织成员" header-align="center" align="center" width="190px"/>
        <el-table-column prop="hklx_desc" label="户口类型" header-align="center" align="center" width="120px"/>
        <el-table-column prop="sjjyjg" label="校验结果" header-align="center" align="center" width="150px">
          <template slot-scope="scope" >
            <div style="color: green">
              {{ scope.row.sjjyjg }}
              <i v-if="scope.row.sjjyjg === '数据校验通过'" class="el-icon-success"></i>
            </div>
          </template>
        </el-table-column>>
        <el-table-column :label="$t('handle')" fixed="right" header-align="center" align="center" width="150">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="catQRCode(scope.row)">二维码</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination :current-page="page" :page-sizes="[10, 20, 50, 100]" :page-size="limit" :total="total"
                     layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle" @current-change="pageCurrentChange">
      </el-pagination>
      <el-dialog :visible.sync="dialogVisible" width="450px">
        <img width="400px" height="400px" :src="dialogImageUrl" alt="">
      </el-dialog>
    </div>
    <el-dialog :visible.sync="visible" title="导出" :close-on-click-modal="false" :close-on-press-escape="false" width="30%">
      <el-form :model="dataForm" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" :label-width="$i18n.locale === 'en-US' ? '120px' : '120px'">
        <el-form-item label="请选择导出格式" prop="longMarker">
          <el-radio-group v-model="exportStyle">
            <el-radio value="excel" label="excel">excel</el-radio>
            <el-radio value="txt" label="txt">txt</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template slot="footer">
        <el-button @click="dataFormSubmitHandle()">确定</el-button>
        <el-button @click="visible = false">关闭</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>

<script>
import mixinViewModule from '@/mixins/view-module'
import qs from "qs";
import Cookies from "js-cookie";

export default {
  mixins: [mixinViewModule],
  data () {
    return {
      mixinViewModuleOptions: {
        getDataListURL: 'business/homesteadHolderPage',
        getDataListIsPage: true,
        exportURL: '/business/homesteadHolderExport',
      },
      visible: false,
      exportStyle: 'excel',
      tableMaxHeight: 0, // 表格最大高度
      dataForm: {
        // regionId: localStorage.userRegionId,
        regionId: '130503100226',
        shyqrdm: '', // 使用权人代码
        zjddm: '', // 宅基地代码
        nmfwdm: '', // 农民房屋代码
        shyqrdbzjlx: '', // 证件类型
        qlrlx: '', // 权利人类型
      },
      options: [{
        value: '130503100',
        label: '南大郭镇',
        children: [{
          value: '130503100226',
          label: '南高村'
        }, {
          value: '130503100206',
          label: '李马村'
        }]
      }],
      dialogImageUrl: '',
      dialogVisible: false
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.tableMaxHeight = (this.$refs.onlineContainer.parentElement.offsetHeight - 150) + "px";
    })
  },
  methods: {
    pageCurrentChange(page) {
      this.pageCurrentChangeHandle(page, 10000)
    },
    handleChange (value) {
      this.dataForm.regionId = value[1]
    },
    dataFormSubmitHandle () {
      var params = qs.stringify({
        token: Cookies.get('token'),
        exportStyle:this.exportStyle,
        ...this.dataForm
      })
      window.location.href = `${window.SITE_CONFIG.apiURL}${this.mixinViewModuleOptions.exportURL}?${params}`
      this.visible = false
    },
    catQRCode(row) {
      var params = qs.stringify({
        token: Cookies.get('token'),
        page_type: 'homestead_holder',
        id: row.id
      })
      this.dialogImageUrl = `${window.SITE_CONFIG.apiURL}` + 'business/getQRCodeCommon?' + `${params}`;
      this.dialogVisible = true;
    }
  }
}
</script>
