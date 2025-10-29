<!-- 农户信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>农户信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span>{{ item.traceability_code }}</span>
        </div>
        <div class="table-list-item">
          <span>要素代码</span><span>{{ item.ysdm }}</span>
        </div>
        <div class="table-list-item">
          <span>所有权人代码</span><span>{{ item.suyqrdm }}</span>
        </div>
        <div class="table-list-item">
          <span>农户代码</span><span>{{ item.nhdm }}</span>
        </div>
        <div class="table-list-item">
          <span>户主姓名</span><span>{{ item.hzxm }}</span>
        </div>
        <div class="table-list-item">
          <span>户主证件类型</span><span>{{ item.hzzjlx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>户主证件号码</span><span>{{ item.hzzjhm }}</span>
        </div>
        <div class="table-list-item">
          <span>通讯地址</span><span>{{ item.txdz }}</span>
        </div>
        <div class="table-list-item">
          <span>户内成员数量</span><span>{{ item.hncysl }}</span>
        </div>
        <div class="table-list-item">
          <span>是否五保户</span><span>{{ item.sfwbh_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>是否贫困户</span><span>{{ item.sfpkh_desc }}</span>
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
        getDataListURL: 'business/homesteadFarmerPage',
      },
      dataList: [],
      dataForm: {
        page_type: "homestead_farmer",
        id: this.$route.query.id,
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
    this.$http.get('/business/homesteadFarmerPage', {
      params: this.dataForm,
      headers: { 'token1': this.token }
    }).then(({ data: res }) => {
      if (res.code !== 0) {
        return this.$message.error(res.msg)
      }
      this.dataList = res.data.list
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
