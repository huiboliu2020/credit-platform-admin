<!-- 宅基地所有权人信息 -->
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
          <el-input v-model="dataForm.suyqrdm" placeholder="所有权人代码" clearable/>
        </el-form-item>
        <el-form-item style="width: 160px">
          <el-input v-model="dataForm.suyqrmc" placeholder="所有权人姓名" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.dbrzjhm" placeholder="代表人证件号码" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="所有权性质" dict-type="homestead_syqxz" v-model="dataForm.suyqxz" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="是否成立村集体经济组织" dict-type="yes_no" v-model="dataForm.sfclncjtjjzz"
                      clearable/>
        </el-form-item>
        <el-form-item>
          <el-button @click="getDataList()">{{ $t('query') }}</el-button>
          <el-button type="primary" @click="visible = true">{{ $t('export') }}</el-button>
        </el-form-item>
      </el-form>
      <el-table v-loading="dataListLoading" :data="dataList" border @selection-change="dataListSelectionChangeHandle"
                :max-height="tableMaxHeight">
        <el-table-column prop="traceability_code" label="溯源编码" header-align="center" align="center" width="220px">
<!--          <template slot-scope="scope">-->
<!--            1001013{{scope.row.suyqrdm}}-->
<!--          </template>-->
        </el-table-column>
        <el-table-column prop="suyqrdm" label="所有权人代码" header-align="center" align="center" width="180px"/>
        <el-table-column prop="qydm" label="区域代码" header-align="center" align="center" width="130px"/>
        <el-table-column prop="suyqrmc" label="所有权人名称" header-align="center" align="center" width="190px"/>
        <el-table-column prop="suyqxz_desc" label="所有权性质" header-align="center" align="center" width="130px"/>
        <el-table-column prop="dbrxm" label="代表人姓名" header-align="center" align="center" width="100px"/>
        <el-table-column prop="dbrzjlx_desc" label="代表人证件类型" header-align="center" align="center" width="120px"/>
        <el-table-column prop="dbrzjhm" label="代表人证件号码" header-align="center" align="center" width="170px"/>
        <el-table-column prop="dbrlxdh" label="代表人联系电话" header-align="center" align="center" width="130px"/>
        <el-table-column prop="dbrtxdz" label="代表人通讯地址" header-align="center" align="center" width="180px"
                         show-tooltip-when-overflow/>
        <el-table-column prop="dbryzbm" label="代表人邮政编码" header-align="center" align="center" width="130px"/>
        <el-table-column prop="sfclncjtjjzz_desc" label="是否成立农村集体经济组织" header-align="center" align="center"
                         width="190px"/>
        <el-table-column prop="sjly_desc" label="数据来源" header-align="center" align="center" width="220px"
                         show-tooltip-when-overflow/>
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
                     layout="total, sizes, prev, pager, next, jumper" @size-change="pageSizeChangeHandle"
                     @current-change="pageCurrentChange">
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
        getDataListURL: 'business/homesteadOwnerPage',
        getDataListIsPage: true,
        exportURL: 'business/exportHomesteadOwner'
      },
      visible: false,
      exportStyle: 'excel',
      tableMaxHeight: 0, // 表格最大高度
      dataForm: {
        // regionId: localStorage.userRegionId,
        regionId: '130503100226',
        suyqrdm: '', // 所有权人代码
        suyqrmc: '', // 所有权人姓名
        dbrzjhm: '', // 代表人证件号码
        suyqxz: '', // 所有权性质
        sfclncjtjjzz: '', // 是否成立农村集体经济组织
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
      this.tableMaxHeight = (this.$refs.onlineContainer.parentElement.offsetHeight - 150) + 'px'
    })
  },
  methods: {
    pageCurrentChange (page) {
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
        page_type: 'homestead_owner',
        id: row.id
      })
      this.dialogImageUrl = `${window.SITE_CONFIG.apiURL}` + 'business/getQRCodeCommon?' + `${params}`;
      this.dialogVisible = true;
    }
  }
}
</script>
