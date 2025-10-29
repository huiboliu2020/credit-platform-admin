<!-- 房屋信息 -->
<template>
  <el-card shadow="never" class="aui-card--fill">
    <div ref="onlineContainer">
      <el-form :inline="true" :model="dataForm" size="medium" @keyup.enter.native="getDataList()">
        <el-form-item style="width: 207px">
<!--          <region-treeselect v-model="dataForm.regionId" placeholder="地区" size="medium"/>-->
<!--          <el-select v-model="dataForm.regionId" placeholder="地区">-->
<!--            <el-option label="南高村" value="130503100226"></el-option>-->
<!--          </el-select>-->
<!--          <el-cascader v-model="dataForm.regionId" placeholder="地区" :options="options" :show-all-levels="false" clearable @change="handleChange"></el-cascader>-->
          <region-treeselect v-model="dataForm.regionId" placeholder="地区" :yanshi="true"/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.zjddm" placeholder="宅基地代码" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.nmfwdm" placeholder="农民房屋代码" clearable/>
        </el-form-item>
        <el-form-item>
          <el-input v-model="dataForm.bdcdyh" placeholder="不动产单元号" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="户型" dict-type="homestead_hx" v-model="dataForm.hx" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="户型结构" dict-type="homestead_hxjg" v-model="dataForm.hxjg" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="房屋结构" dict-type="homestead_fwjg" v-model="dataForm.fwjg" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="房屋用途" dict-type="homestead_fwyt" v-model="dataForm.fwyt" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="房屋类型" dict-type="homestead_fwlx" v-model="dataForm.fwlx" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="房屋性质" dict-type="homestead_fwxz" v-model="dataForm.fwxz" clearable/>
        </el-form-item>
        <el-form-item>
          <ren-select placeholder="数据来源" dict-type="homestead_sjly" v-model="dataForm.sjly" clearable/>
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
<!--            1001010{{scope.row.nmfwdm}}-->
<!--          </template>-->
        </el-table-column>
        <el-table-column prop="zjddm" label="宅基地代码" header-align="center" align="center" width="220px"/>
        <el-table-column prop="nmfwdm" label="农民房屋代码" header-align="center" align="center" width="160px"/>
        <el-table-column prop="bdcdyh" label="不动产单元号" header-align="center" align="center" width="150px"/>
        <el-table-column prop="nmfwmj" label="农民房屋面积（㎡）" header-align="center" align="center" width="160px"/>
        <el-table-column prop="zrzh" label="自然幢号" header-align="center" align="center" width="140px"/>
        <el-table-column prop="nmfwzh" label="幢号" header-align="center" align="center" width="150px"/>
        <el-table-column prop="zl" label="坐落" header-align="center" align="center" width="120px"
                         show-tooltip-when-overflow/>
        <el-table-column prop="hx_desc" label="户型" header-align="center" align="center"></el-table-column>
        <el-table-column prop="hxjg_desc" label="户型结构" header-align="center" align="center"></el-table-column>
        <el-table-column prop="fwjg_desc" label="房屋结构" header-align="center" align="center" width="160px"/>
        <el-table-column prop="fwyt_desc" label="房屋用途" header-align="center" align="center" width="140px"/>
        <el-table-column prop="fjzdmj" label="房基占地面积（㎡）" header-align="center" align="center" width="150px"/>
        <el-table-column prop="jzmj" label="建筑面积（㎡）" header-align="center" align="center" width="120px"/>
        <el-table-column prop="sfjf_desc" label="是否纠纷" header-align="center" align="center"></el-table-column>
        <el-table-column prop="sfcf_desc" label="是否查封" header-align="center" align="center"></el-table-column>
        <el-table-column prop="fwlx_desc" label="房屋类型" header-align="center" align="center"></el-table-column>
        <el-table-column prop="fwxz_desc" label="房屋性质" header-align="center" align="center" width="160px"/>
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
import {toFixed} from "@/utils/validate";

export default {
  mixins: [mixinViewModule],
  data () {
    return {
      mixinViewModuleOptions: {
        getDataListURL: 'business/homesteadHousePage',
        getDataListIsPage: true,
        exportURL: 'business/exporthomesteadHouse'
      },
      visible: false,
      exportStyle: 'excel',
      tableMaxHeight: 0, // 表格最大高度
      dataForm: {
        // regionId: localStorage.userRegionId,
        regionId: '130503100226',
        zjddm: '', // 宅基地代码
        nmfwdm: '', // 农民房屋代码
        bdcdyh: '', // 不动产单元号
        hx: '', // 户型
        hxjg: '', // 户型结构
        fwjg: '', // 房屋结构
        fwyt: '', // 房屋用途
        fwlx: '', // 房屋类型
        fwxz: '', // 房屋性质
        sjly: '', // 数据来源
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
      this.tableMaxHeight = (this.$refs.onlineContainer.parentElement.offsetHeight - 205) + 'px'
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
    query () {
      this.dataListLoading = true
      this.$http.get(
          this.mixinViewModuleOptions.getDataListURL,
          {
            params: {
              order: this.order,
              orderField: this.orderField,
              page: this.mixinViewModuleOptions.getDataListIsPage ? this.page : null,
              limit: this.mixinViewModuleOptions.getDataListIsPage ? this.limit : null,
              ...this.dataForm
            }
          }
      ).then(({ data: res }) => {
        this.dataListLoading = false
        if (res.code !== 0) {
          this.dataList = []
          this.total = 0
          return this.$message.error(res.msg)
        }
        this.dataList = this.mixinViewModuleOptions.getDataListIsPage ? res.data.list : res.data
        this.total = this.mixinViewModuleOptions.getDataListIsPage ? res.data.total : 0
        this.dataList.forEach(e=>{
          e.hx_desc = '三居室'
          e.hxjg_desc = '平层'
          e.fwyt_desc = '住宅'
          e.fjzdmj = (e.jzmj * 1.5).toFixed(2)
          e.sfjf_desc = '否'
          e.sfcf_desc = '否'
        })
      }).catch(() => {
        this.dataListLoading = false
      })
    },
    catQRCode(row) {
      var params = qs.stringify({
        token: Cookies.get('token'),
        page_type: 'homestead_house',
        id: row.id
      })
      this.dialogImageUrl = `${window.SITE_CONFIG.apiURL}` + 'business/getQRCodeCommon?' + `${params}`;
      this.dialogVisible = true;
    }
  }
}
</script>
