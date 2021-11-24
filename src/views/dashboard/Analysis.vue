<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="container">
      <div class="banner-container">
        <div class="banner-box">
          <h3 class="tip">农村信用信息查询服务</h3>
          <div class="desp-box flex-center-justify-center">
            <div class="line"></div>
            以信用管理激活乡村治理 让守信者一路畅通
            <div class="line"></div>
          </div>
          <el-form
            :model="ruleForm"
            :rules="rules"
            ref="ruleForm"
            @submit.native.prevent
          >
            <div class="search-box flex-center">
              <el-form-item prop="search" style="margin-bottom: 0; width: 100%">
                <el-select
                  @change="selectChanged"
                  v-model="label"
                  class="selectLeft"
                >
                  <el-option label="农业经营主体信用" :value="1"></el-option>
                  <el-option label="村集体经济信用" :value="2"></el-option>
                </el-select>
                <el-select
                  class="selectRight"
                  @visible-change="isShowSelectOptions"
                  ref="select"
                  v-model="ruleForm.search"
                  :multiple="false"
                  filterable
                  remote
                  default-first-option
                  reserve-keyword
                  :placeholder="placeholder"
                  :remote-method="remoteMethod"
                  :loading="loading"
                >
                  <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.name"
                  >
                    <div class="span" v-html="item.value"></div>
                  </el-option>
                </el-select>
              </el-form-item>
              <div
                class="search-btn flex-center-justify-center"
                @click="toSearch"
              >
                <div
                  class="span"
                  style="
                    height: 24px;
                    border: 1px solid rgb(54, 97, 243, 0.8);
                    margin-right: 10px;
                  "
                ></div>
                <div class="span search-icon"></div>
                搜索
              </div>
            </div>
          </el-form>
          <div class="search-bt flex-center-justify-center">
            <div class="search-bt-item">
              <el-image
                class="img"
                :src="require('@/assets/img/credit/pic_1.png')"
                fit="cover"
              ></el-image>
              <p>专属农村数据</p>
            </div>
            <div class="search-bt-item">
              <el-image
                class="img"
                :src="require('@/assets/img/credit/pic_2.png')"
                fit="cover"
              ></el-image>
              <p>数据维度丰富</p>
            </div>
            <div class="search-bt-item">
              <el-image
                class="img"
                :src="require('@/assets/img/credit/pic_3.png')"
                fit="cover"
              ></el-image>
              <p>信息安全合规</p>
            </div>
            <div class="search-bt-item">
              <el-image
                class="img"
                :src="require('@/assets/img/credit/pic_4.png')"
                fit="cover"
              ></el-image>
              <p>服务便捷高效</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  data() {
    return {
      label: 1,
      placeholder: "输入新型农业经营主体",
      options: [],
      list: [],
      loading: false,
      ruleForm: {
        search: "",
      },
      rules: {
        search: [
          {
            required: true,
            message: "请输入新型农业经营主体",
            trigger: "change",
          },
        ],
      },
    };
  },
  created() {},
  activated() {
    (this.label = 1),
      (this.placeholder = "输入新型农业经营主体"),
      (this.options = []),
      (this.list = []),
      (this.loading = false),
      (this.ruleForm.search = "");

    this.$nextTick(() => {
      this.$refs.ruleForm.clearValidate();
    });
  },
  mounted() {
    // 绑定监听事件
    window.addEventListener("keydown", this.keyDown);
  },
  destroyed() {
    // 销毁事件
    window.removeEventListener("keydown", this.keyDown, false);
  },
  methods: {
    selectChanged(value) {
      this.ruleForm.search = "";
      this.options = [];
      this.list = [];
      if (value == 1) {
        this.placeholder = "输入新型农业经营主体";
        this.rules.search[0].message = "请输入新型农业经营主体";
      } else {
        this.placeholder = "输入乡村名称";
        this.rules.search[0].message = "请输入乡村名称";
      }
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate();
      });
    },

    // 是否显示下拉框
    isShowSelectOptions(isShowSelectOptions) {
      if (!isShowSelectOptions) this.$refs.select.blur();
    },
    keyDown(e) {
      if (e.keyCode === 13) {
        this.toSearch();
      }
    },
    // 模糊搜索下拉框
    remoteMethod(query) {
      if (query !== "") {
        this.loading = true;
        if (this.label == 1) this.getZhuTi(query);
        else this.getCunJiTi(query);
      } else {
        this.options = [];
      }
    },
    toSearch() {
      this.$refs["ruleForm"].validate((valid) => {
        if (valid) {
          console.log(this.ruleForm.search);
          debugger;
          if (this.label == 1)
            this.$router.push({
              path: "/creditDetail",
              query: { searchVal: this.ruleForm.search },
            });
          else
            this.$router.push({
              path: "/villageCollective",
              query: { searchVal: this.ruleForm.search },
            });
        } else {
          return false;
        }
      });
    },
    getZhuTi(query) {
      this.$http
        .get(
          `${window.SITE_CONFIG.xinNongYun}cms/openApi/nameOptions?businessName=${query}`
        )
        .then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg);
          }
          this.loading = false;
          this.list = res.result.records;
          this.options = this.list.filter((item) => {
            // return item.name.indexOf(query) > -1 ;
            return item.name;
          });
        })
        .catch(() => {
          this.$message.error("网络不给力，请稍后重试");
        });
    },
    getCunJiTi(query) {
      this.$http
        .get(
          `${window.SITE_CONFIG.bigData}api/economyscore/getFullRegName?regName=${query}`,
          {
            headers: {
              token1: "c0c2efd4a6d14d6dbcd746d4f918e87c",
            },
          }
        )
        .then(({ data: res }) => {
          if (res.code !== 0) {
            return this.$message.error(res.msg);
          }
          this.loading = false;
          let arr = [];
          for (let i = 0; i < res.data.length; i++) {
            arr.push({ name: res.data[i], value: res.data[i] });
          }
          this.list = arr;
          this.options = this.list.filter((item) => {
            return item.name;
            // return item.name.indexOf(query) > -1 ;
          });
        })
        .catch(() => {
          this.$message.error("网络不给力，请稍后重试");
        });
    },
  },
};
</script>

<style lang="scss" scoped>
/deep/.el-card__body {
  padding: 0;
}
.flex-center {
  display: flex;
  display: -webkit-flex;
  align-items: center;
}
.flex-center-justify-center {
  display: flex;
  display: -webkit-flex;
  align-items: center;
  justify-content: center;
}
.container {
  width: 100%;
  height: calc(calc(100vh - 50px - 38px - 30px) - 2px);
  box-sizing: border-box;
  min-width: 1200px;
  .banner-container {
    position: relative;
    width: 100%;
    height: 100%;
    background: url("~@/assets/img/credit/banner.png") no-repeat;
    background-position: center center;
    background-size: cover;
    margin: 0 auto;
    .banner-box {
      width: 1200px;
      margin: 0 auto;
      padding-top: 110px;
      .tip {
        font-size: 43px;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        margin-bottom: 10px;
      }
      .desp-box {
        font-size: 24px;
        font-weight: 400;
        color: #ffffff;
        margin-bottom: 56px;
        display: flex;
        .line {
          width: 137px;
          height: 1px;
          background: #ffffff;
          opacity: 0.5;
          margin: 24px;
        }
      }
      .search-box {
        display: flex;
        width: 790px;
        height: 52px;
        background: #ffffff;
        margin: 0 auto 152px;
        border-radius: 3px;
        // overflow: hidden;
        .search {
          width: 672px;
          height: 52px;
          font-size: 14px;
          font-weight: 400;
          color: #333;
          box-sizing: border-box;
          border: none;
          padding: 0 30px;
          &::placeholder {
            color: #ccc;
          }
        }
        .search-btn {
          width: 118px;
          height: 100%;
          background: #fff;
          font-size: 16px;
          font-weight: 500;
          color: #3661f3;
          cursor: pointer;
          border-radius: 3px;
          .search-icon {
            width: 24px;
            height: 24px;
            background: url("~@/assets/img/credit/btn_search.png") no-repeat;
            background-size: 100% 100%;
            margin-right: 4px;
            margin-top: 3px;
          }
          .span {
            display: inline-block;
          }
          &:hover {
            // box-shadow: 0px 6px 20px 0px rgba(0, 0, 0, 0.2);
          }
        }
      }
      .search-bt {
        display: flex;
        justify-content: center;
        .search-bt-item {
          text-align: center;
          margin: 0 60px;
          .img {
            width: 90px;
            height: 90px;
            margin-bottom: 10px;
          }
          p {
            font-size: 16px;
            font-weight: 500;
            color: #ffffff;
          }
          &:hover {
            transform: translateY(-5px);
            transition: all 0.2s;
          }
          &:hover p {
            font-weight: bold;
          }
        }
      }
    }
  }

  /deep/.el-input__inner {
    height: 52px !important;
    line-height: 52px !important;
    outline: 0 !important;
    padding: 0 !important;
    border: 0;
  }
  /deep/.el-form-item__error {
    left: 180px;
  }

  /deep/.el-select.selectLeft {
    width: 160px;
    .el-input__inner {
      padding-left: 16px !important;
    }
  }
  /deep/.el-select.selectRight {
    width: calc(100% - 160px);
    .el-input__inner {
      padding-left: 20px !important;
    }
  }
  /deep/.el-form-item__content {
    display: flex;
    width: 100%;
  }
}
</style>
