<!-- 户内成员信息 -->
<template>
  <div class="main">
    <div class="header">
      <h3>户内成员信息</h3>
    </div>
    <div class="table">
      <div v-for="(item, index) in dataList" :key="index" class="table-list">
        <div class="table-list-item">
          <span>溯源编码</span><span>1001012{{ testText(item.zjhm) }}</span>
        </div>
        <div class="table-list-item">
          <span>农户代码</span><span>{{ item.nhdm }}</span>
        </div>
        <div class="table-list-item">
          <span>姓名</span><span>{{ item.xm }}</span>
        </div>
        <div class="table-list-item">
          <span>证件类型</span><span>{{ item.zjlx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>证件号码</span><span>{{ item.zjhm }}</span>
        </div>
        <div class="table-list-item">
          <span>性别</span><span>{{ item.xb_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>与户主关系</span><span>{{ item.yhzgx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>户口类型</span><span>{{ item.hklx_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>联系电话</span><span>{{ item.lxdh }}</span>
        </div>
        <div class="table-list-item">
          <span>婚姻状况</span><span>{{ item.hyzk_desc }}</span>
        </div>
        <div class="table-list-item">
          <span>是否本集体经济组织成员</span><span>{{ item.sfbjtjjzzcy_desc }}</span>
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
        getDataListURL: 'business/homesteadMemberPage',
      },
      dataList: [],
      dataForm: {
        page_type: "homestead_member",
        nhdm: this.$route.query.nhdm,
        xm: this.$route.query.xm,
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
    this.$http.get('/business/homesteadMemberPage', {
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
    testText(data){
      if (data != null && data != '' && data.length > 10) {
        let value = data.substring(0,6)+data.substring(data.length - 4);
        return value;
      }else{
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
