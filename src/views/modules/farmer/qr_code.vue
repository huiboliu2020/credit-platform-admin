<!-- 农户基础信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>农户基础信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span> 1001007{{ testText(item.idnumber) }}</span>
        </div>
        <div class="table-list-item">
          <span>地区</span>
          <span>
            <template v-if="item.village_id != '-9999'">{{ item.village_name }}</template>
            <template v-else-if="item.town_id != '-9999'">{{ item.town_name }}</template>
            <template v-else-if="item.county_id != '-9999'">{{ item.county_name }}</template>
            <template v-else-if="item.city_id != '-9999'">{{ item.city_name }}</template>
            <template v-else>{{ item.province_name }}</template>
          </span>
        </div>
        <div class="table-list-item">
          <span>地址</span><span>{{ item.address }}</span>
        </div>
        <div class="table-list-item">
          <span>农户类型</span><span>{{ item.type_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>农户姓名</span><span>{{ item.fname }}</span>
        </div>
        <div class="table-list-item">
          <span>与户主关系</span><span>{{ item.relationship_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>联系方式</span><span>{{ item.phone }}</span>
        </div>
        <div class="table-list-item">
          <span>性别</span><span>{{ item.sex_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>身份证号</span><span>{{ item.idnumber }}</span>
        </div>
        <div class="table-list-item">
          <span>民族</span><span>{{ item.nation }}</span>
        </div>
        <div class="table-list-item">
          <span>承包地确权面积（亩）</span><span>{{ item.contracted_land_area2 }}</span>
        </div>
        <div class="table-list-item">
          <span>宅基地使用面积（㎡）</span><span>{{ item.homestead_area1 }}</span>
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
        getDataListURL: 'business/farmerPage',
      },
      dataList: [],
      dataForm: {
        farmer_id: this.$route.query.farmer_id
      },
      token: this.$route.query.token
    }
  },
  mounted() {
  },
  created() {
    console.log(this.token, 'token')
    console.log(this.dataForm, 'form')
    this.$http.get('/business/getQRresult', {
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
    testText(data) {
      if (data != null && data != '' && data.length > 10) {
        let value = data.substring(0, 6) + data.substring(data.length - 4);
        return value;
      } else {
        return '';
      }
    }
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
