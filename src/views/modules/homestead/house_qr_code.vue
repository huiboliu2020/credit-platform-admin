<!-- 房屋信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>房屋信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span>1001010{{item.nmfwdm}}</span>
        </div>
        <div class="table-list-item">
          <span>宅基地代码</span><span>{{ item.zjddm }}</span>
        </div>
        <div class="table-list-item">
          <span>农民房屋代码</span><span>{{ item.nmfwdm }}</span>
        </div>
        <div class="table-list-item">
          <span>不动产单元号</span><span>{{ item.bdcdyh }}</span>
        </div>
        <div class="table-list-item">
          <span>农民房屋面积（㎡）</span><span>{{ item.nmfwmj }}</span>
        </div>
        <div class="table-list-item">
          <span>自然幢号</span> <span>{{ item.zrzh }}</span>
        </div>
        <div class="table-list-item">
          <span>幢号</span><span>{{ item.nmfwzh }}</span>
        </div>
        <div class="table-list-item">
          <span>坐落</span><span>{{ item.zl }}</span>
        </div>
        <div class="table-list-item">
          <span>户型</span><span>{{ item.hx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>户型结构</span><span>{{ item.hxjg_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>房屋结构</span><span>{{ item.fwjg_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>房屋用途</span><span>{{ item.fwyt_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>房基占地面积（㎡）</span><span>{{ item.fjzdmj }}</span>
        </div>
        <div class="table-list-item">
          <span>建筑面积（㎡）</span><span>{{ item.jzmj }}</span>
        </div>
        <div class="table-list-item">
          <span>是否纠纷</span><span>{{ item.sfjf_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>是否查封</span><span>{{ item.sfcf_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>房屋类型</span><span>{{ item.fwlx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>房屋性质</span><span>{{ item.fwxz_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>数据来源</span><span>{{ item.sjly_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>校验结果</span><span style="color: green">{{ item.sjjyjg }}
         <i v-if="item.sjjyjg === '数据校验通过'" class="el-icon-success"></i></span>
        </div>
      </div>
    </div>
  </div>

</template>

<script>

export default {
  data() {
    return {
      mixinViewModuleOptions: {
        getDataListURL: 'business/homesteadHousePage',
      },
      dataList: [],
      dataForm: {
        page_type: "homestead_house",
        nmfwdm: this.$route.query.nmfwdm,
        page: 1,
        limit: 1
      },
      token: this.$route.query.token
    }
  },
  mounted() {
  },
  created() {
    console.log(this.token, 'token')
    console.log(this.dataForm, 'form')
    this.$http.get('/business/homesteadHousePage', {
      params: this.dataForm,
      headers: { 'token1': this.token }
    }).then(({ data: res }) => {
      if (res.code !== 0) {
        return this.$message.error(res.msg)
      }
      this.dataList = res.data.list.forEach(
          e=>{
            e.hx_desc = '三居室'
            e.hxjg_desc = '平层'
            e.fwyt_desc = '住宅'
            e.fjzdmj = (e.jzmj * 1.5).toFixed(2)
            e.sfjf_desc = '否'
            e.sfcf_desc = '否'
          }
      )
      this.total = 0
    }).catch(() => {
    })
  },
  methods: {
  }
}
</script>
<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  background: #fff;
  padding: 20px 30px;
  box-sizing: border-box;
}

.header {
  text-align: center;
}

.table {
  display: flex;


  &-list {
    width: 100%;
    line-height: 2.7rem;

    &-item {
      width: 100%;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #eee;
      font-size: 1rem;
    }
  }
}
</style>
