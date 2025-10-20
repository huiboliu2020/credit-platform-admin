<!-- 宅基地所有权人信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>宅基地所有权人信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span> 1001013{{ item.suyqrdm }}</span>
        </div>
        <div class="table-list-item">
          <span>所有权人代码</span><span>{{ item.suyqrdm }}</span>
        </div>
        <div class="table-list-item">
          <span>区域代码</span><span>{{ item.qydm }}</span>
        </div>
        <div class="table-list-item">
          <span>所有权人名称</span><span>{{ item.suyqrmc }}</span>
        </div>
        <div class="table-list-item">
          <span>所有权性质</span><span>{{ item.suyqxz_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>代表人姓名</span><span>{{ item.dbrxm }}</span>
        </div>
        <div class="table-list-item">
          <span>代表人证件类型</span><span>{{ item.dbrzjlx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>代表人证件号码</span><span>{{ item.dbrzjhm }}</span>
        </div>
        <div class="table-list-item">
          <span>代表人联系电话</span><span>{{ item.dbrlxdh }}</span>
        </div>
        <div class="table-list-item">
          <span>代表人通讯地址</span><span>{{ item.dbrtxdz }}</span>
        </div>
        <div class="table-list-item">
          <span>代表人邮政编码</span><span>{{ item.dbryzbm }}</span>
        </div>
        <div class="table-list-item">
          <span>是否成立农村集体经济组织</span><span>{{ item.sfclncjtjjzz_desc }}</span>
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
        getDataListURL: 'business/homesteadOwnerPage',
      },
      dataList: [],
      dataForm: {
        page_type: "homestead_owner",
        suyqrdm: this.$route.query.suyqrdm,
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
    this.$http.get('/business/homesteadOwnerPage', {
      params: this.dataForm,
      headers: {'token1': this.token}
    }).then(({data: res}) => {
      if (res.code !== 0) {
        return this.$message.error(res.msg)
      }
      this.dataList = res.data.list
      this.total = 0
    }).catch(() => {
    })
  },
  methods: {}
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
