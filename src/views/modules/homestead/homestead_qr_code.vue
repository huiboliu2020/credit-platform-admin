<!-- 宅基地信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>宅基地信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span>{{ item.traceability_code }}</span>
        </div>
<!--        <div class="table-list-item">-->
<!--          <span>所属区划</span>-->
<!--          <span>-->
<!--            <template v-if="item.village_id != '-9999'">{{ item.village_name }}</template>-->
<!--            <template v-else-if="item.town_id != '-9999'">{{ item.town_name }}</template>-->
<!--            <template v-else-if="item.county_id != '-9999'">{{ item.county_name }}</template>-->
<!--            <template v-else-if="item.city_id != '-9999'">{{ item.city_name }}</template>-->
<!--            <template v-else>{{ item.province_name }}</template>-->
<!--          </span>-->
<!--        </div>-->
        <div class="table-list-item">
          <span>宅基地代码</span><span>{{ item.zjddm }}</span>
        </div>
        <div class="table-list-item">
          <span>宅基地批准面积（㎡）</span><span>{{ item.zjdpzmj }}</span>
        </div>
        <div class="table-list-item">
          <span>是否超占</span><span>{{ item.sfcz_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>超占面积（㎡）</span><span>{{ item.czmj }}</span>
        </div>
        <div class="table-list-item">
          <span>宅基地取得方式</span> <span>{{ item.zjdqdfs_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>宅基地取得时间</span><span>{{ item.zjdqdsj }}</span>
        </div>
        <div class="table-list-item">
          <span>是否发证</span><span>{{ item.sffz_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>证书号</span><span>{{ item.zsh }}</span>
        </div>
        <div class="table-list-item">
          <span>发证单位</span><span>{{ item.fzdw }}</span>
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
        getDataListURL: 'business/homesteadPage',
      },
      dataList: [],
      dataForm: {
        page_type: "homestead",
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
    this.$http.get('/business/homesteadPage', {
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
