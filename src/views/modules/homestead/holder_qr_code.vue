<!-- 宅基地使用权人信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>宅基地使用权人信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span>1001014{{ item.bdcqzh }}</span>
        </div>
        <div class="table-list-item">
          <span>使用权人代码</span><span>{{ item.shyqrdm }}</span>
        </div>
        <div class="table-list-item">
          <span>不动产单元号</span><span>{{ item.bdcdyh }}</span>
        </div>
        <div class="table-list-item">
          <span>宅基地代码</span><span>{{ item.zjddm }}</span>
        </div>
        <div class="table-list-item">
          <span>农民房屋代码</span><span>{{ item.nmfwdm }}</span>
        </div>
        <div class="table-list-item">
          <span>权利人名称</span><span>{{ item.shyqrdbxm }}</span>
        </div>
        <div class="table-list-item">
          <span>不动产权证号</span><span>{{ item.bdcqzh }}</span>
        </div>
        <div class="table-list-item">
          <span>证件类型</span><span>{{ item.shyqrdbzjlx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>证件号</span><span>{{ item.shyqrdbzjhm }}</span>
        </div>
        <div class="table-list-item">
          <span>发证机关</span><span>{{ item.fzjg }}</span>
        </div>
        <div class="table-list-item">
          <span>权利人类型</span><span>{{ item.qlrlx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>是否农村集体经济组织成员</span><span>{{ item.sfbncjtjjzzcy_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>户口类型</span><span>{{ item.hklx_desc }}</span>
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
        getDataListURL: 'business/homesteadHolderPage',
      },
      dataList: [],
      dataForm: {
        page_type: "homestead_holder",
        shyqrdm: this.$route.query.shyqrdm,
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
    this.$http.get('/business/homesteadHolderPage', {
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
