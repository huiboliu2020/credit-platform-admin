<!-- 农村资产基础信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>农村资产基础信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span>   1001008{{item.asset_code}}</span>
        </div>
        <div class="table-list-item">
          <span>所属区划</span>
          <span>
            <template v-if="item.village_id != '-9999'">{{ item.village_name }}</template>
            <template v-else-if="item.town_id != '-9999'">{{ item.town_name }}</template>
            <template v-else-if="item.county_id != '-9999'">{{ item.county_name }}</template>
            <template v-else-if="item.city_id != '-9999'">{{ item.city_name }}</template>
            <template v-else>{{ item.province_name }}</template>
          </span>
        </div>
        <div class="table-list-item">
          <span>资产编号</span><span>{{ item.asset_village_seq_code }}</span>
        </div>
        <div class="table-list-item">
          <span>资产名称</span><span>{{ item.asset_name }}</span>
        </div>
        <div class="table-list-item">
          <span>资产种类</span><span>{{ item.asset_category_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>资产类别</span><span>{{ item.asset_category_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>购置时间</span>
          <span>
            {{ item.buy_time.substr(0, 10) }}
          </span>
        </div>
        <div class="table-list-item">
          <span>预计使用</span><span>{{ item.life_cycle_months }}</span>
        </div>
        <div class="table-list-item">
          <span>资产原值</span><span>{{ item.asset_init_value_amt }}</span>
        </div>
        <div class="table-list-item">
          <span>净值</span><span>{{ item.asset_net_value_amt }}</span>
        </div>
        <div class="table-list-item">
          <span>初始资产</span><span>{{ item.init_import_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>资产状态</span><span>{{ item.active_desc }}</span>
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
        getDataListURL: 'business/assetPage',
      },
      dataList: [],
      dataForm: {
        page_type: "asset_code",
        asset_code: this.$route.query.assetCode
      },
      token: this.$route.query.token
    }
  },
  mounted() {
  },
  created() {
    console.log(this.token, 'token')
    console.log(this.dataForm, 'form')
    this.$http.get('/business/getAssetQRPage', {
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
