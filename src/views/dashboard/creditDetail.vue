<template>
    <el-card shadow="never" class="aui-card--fill">
        <div class="container">
            <div class="contain" >
                <div class="base-box">
                    <div class="base-tp flex">
                        <el-image class="img lf-img" :src="require('@/assets/img/credit_detail/base.png')" fit="cover"></el-image>
                        <div class="rt-box">
                            <div class="tp flex-center">
                                <h3 class="ellipsis">{{creditObj.businessName}}</h3>
                                <div class="span state">{{creditObj.operateStatus_dictText || '开业'}}</div>
                            </div>
                            <div class="bt flex">
                                <div class="item"><div class="span">法人姓名：</div>{{creditObj.legalPersonName}}</div>
                                <div class="item"><div class="span">注册资本：</div>{{creditObj.registeredCapital}}（万元）</div>
                                <div class="item"><div class="span">统一社会信用代码：</div>{{creditObj.businessLicense}}</div>
                            </div>
                        </div>
                    </div>
                    <div class="base-bt flex">
                        <div class="item flex-center"><div class="span">主营类型：</div><div class="cont">{{creditObj.mainBusinessType_dictText}}</div></div>
                        <div class="item flex-center"><div class="span">主体类型：</div><div class="cont">{{creditObj.businessType_dictText}}</div></div>
                        <div class="item flex-center"><div class="span">工商登记日期：</div><div class="cont">{{creditObj.registrationTime}}</div></div>
                        <div class="item flex-center"><div class="span">组织机构代码：</div><div class="cont">{{creditObj.organizationId}}</div></div>
                        <div class="item flex-center"><div class="span">实缴资本：</div><div class="cont">{{creditObj.realCapital}}（万元）</div></div>
                        <div class="item flex-center"><div class="span">联系电话：</div><div class="cont">{{creditObj.contactTel}}</div></div>
                        <div class="item item2 flex-center"><div class="span">主体服务范围：</div><div class="cont">{{creditObj.businessScope}}</div></div>
                        <div class="item flex-center"><div class="span">主体地址：</div><div class="cont">{{creditObj.address}}</div></div>
                    </div>
                </div>
                <div class="credit-box">
                    <h3 class="credit-tip">基本信息</h3>
                    <div class="credit-cont">
                        <div class="credit-item flex">
                            <el-image class="img lf" :src="require('@/assets/img/credit_detail/meeting1.png')" fit="cover"></el-image>
                            <div class="rt">
                                <h3 class="tip">经营信息</h3>
                                <div class="base-bt flex">
                                    <div class="item flex-center"><div class="span">经营服务内容：</div><div class="cont">{{creditObj.businessServiceContent_dictText}}</div></div>
                                    <div class="item flex-center"><div class="span">主要经营类型：</div><div class="cont">{{creditObj.industry}}</div></div>
                                    <div class="item flex-center"><div class="span">新农直报认证：</div><div class="cont">{{creditObj.isCertification_dictText}}</div></div>
                                    <div class="item flex-center"><div class="span">示范级别：</div><div class="cont">{{creditObj.demonstrationLevel_dictText}}</div></div>
                                    <!-- <div class="item flex-center"><div>主营类型：</div><div class="cont">{{creditObj.isCertification_dictText}}</div></div> -->
                                    <div class="item flex-center"><div class="span">常年雇工：</div><div class="cont">{{creditObj.employeeCount}}</div></div>
                                    <!-- <div class="item flex-center"><div>经营范围：</div><div class="cont">{{creditObj.isCertification_dictText}}</div></div> -->
                                </div>
                            </div>
                        </div>
                        <div class="credit-item flex">
                            <el-image class="img lf" :src="require('@/assets/img/credit_detail/meeting2.png')" fit="cover"></el-image>
                            <div class="rt">
                                <h3 class="tip">种植信息</h3>
                                <div class="base-bt flex">
                                    <div class="item flex-center"><div class="span">社员规模：</div><div class="cont">{{creditObj.memberCount}}</div></div>
                                    <div class="item flex-center"><div class="span">流转土地：</div><div class="cont">{{creditObj.flowLand}}</div></div>
                                    <div class="item flex-center"><div class="span">产业规模：</div><div class="cont">{{creditObj.industryScale}}</div></div>
                                    <div class="item flex-center"><div class="span">种植规模：</div><div class="cont">{{creditObj.zztdgm}}</div></div>
                                    <div class="item flex-center"><div class="span">种植品种：</div><div class="cont">{{creditObj.zzpz}}</div></div>
                                    <div class="item flex-center"><div class="span">种植产量：</div><div class="cont">{{creditObj.zzcl}}</div></div>
                                </div>
                            </div>
                        </div>
                        <div class="credit-item flex">
                            <el-image class="img lf" :src="require('@/assets/img/credit_detail/meeting3.png')" fit="cover"></el-image>
                            <div class="rt">
                                <h3 class="tip">养殖信息</h3>
                                <div class="base-bt flex">
                                    <div class="item flex-center"><div class="span">社员规模：</div><div class="cont">{{creditObj.memberCount}}</div></div>
                                    <div class="item flex-center"><div class="span">养殖区：</div><div class="cont">{{creditObj.yztdgm}}</div></div>
                                    <div class="item flex-center"><div class="span">养殖品种：</div><div class="cont">{{creditObj.yzpz}}</div></div>
                                    <div class="item flex-center"><div class="span">年出栏：</div><div class="cont">{{creditObj.yzcl}}</div></div>
                                </div>
                            </div>
                        </div>
                        <div class="credit-item flex">
                            <el-image class="img lf" :src="require('@/assets/img/credit_detail/meeting4.png')" fit="cover"></el-image>
                            <div class="rt">
                                <h3 class="tip">资质证书</h3>
                                <div class="base-bt flex">
                                    <div class="item flex-center"><div class="span">无公害认证：</div><div class="cont">{{creditObj.wghrz == '0' ? '未认证' : '已认证'}}</div></div>
                                    <div class="item flex-center"><div class="span">绿色产品认证：</div><div class="cont">{{creditObj.lscprz == '0' ? '未认证' : '已认证'}}</div></div>
                                    <div class="item flex-center"><div class="span">有机产品认证：</div><div class="cont">{{creditObj.yjcprz == '0' ? '未认证' : '已认证'}}</div></div>
                                    <div class="item flex-center"><div class="span">注册商标名称：</div><div class="cont">{{creditObj.zcsbmc}}</div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </el-card>
</template>
<script>
export default {
    data(){
        return{
            searchVal:'',
            creditObj:{
              businessName: undefined
            },
        }
    },
    created(){},
    activated() {
      this.searchVal = this.$route.query.searchVal;
      this.getDetail();
    },
    mounted(){
        this.searchVal = this.$route.query.searchVal;
        this.getDetail();
    },
    methods:{
        getDetail() {
          if(this.searchVal == "深泽县双旺养猪场"){
            this.creditObj.businessName = "深泽县双旺养猪场"
            this.creditObj.operateStatus_dictText= "开业"
            this.creditObj.legalPersonName = "张振军"
            this.creditObj.registeredCapital = "100"
            this.creditObj.businessLicense = "92130128MA08YUFT4T"

            this.creditObj.mainBusinessType_dictText = "猪的饲养与销售"
            this.creditObj.businessType_dictText = "农业企业"
            this.creditObj.registrationTime = "2017-08-24"
            this.creditObj.organizationId = "MA08YUFT4"
            this.creditObj.realCapital = "100"
            this.creditObj.contactTel = "130****4909"
            this.creditObj.businessScope = "猪的饲养、销售。（依法须经批准的项目，经相关部门批准后方可开展经营活动）"
            this.creditObj.address = "深泽县西环路工业园区对面"

            this.creditObj.businessServiceContent_dictText = "猪的饲养、销售"
            this.creditObj.industry = "畜牧业"
            this.creditObj.isCertification_dictText = "未通过"
            this.creditObj.demonstrationLevel_dictText = "普通"
            this.creditObj.employeeCount = "5人"

            this.creditObj.memberCount = "11-20人"
            this.creditObj.flowLand = "20亩"
            this.creditObj.industryScale = "小型（年产值<50万）"
            this.creditObj.zztdgm = "露地种植"
            this.creditObj.zzpz = "小麦/玉米"
            this.creditObj.zzcl = "年产量<100吨"

            this.creditObj.yztdgm = "保育区"
            this.creditObj.yzpz = "长白猪"
            this.creditObj.yzcl = "1000头"

            this.creditObj.wghrz = "0"
            this.creditObj.lscprz = "0"
            this.creditObj.yjcprz = "0"
            this.creditObj.zcsbmc = "双旺"
          }else if(this.searchVal == "丰宁满族自治县坦途水利农民专业合作社"){
            this.creditObj.businessName = "丰宁满族自治县坦途水利农民专业合作社"
            this.creditObj.operateStatus_dictText= ""
            this.creditObj.legalPersonName = "刘瑞昕"
            this.creditObj.registeredCapital = "100"
            this.creditObj.businessLicense = "93130826MA07RA0J3A"

            this.creditObj.mainBusinessType_dictText = "水利灌溉设备技术服务"
            this.creditObj.businessType_dictText = "专业合作社"
            this.creditObj.registrationTime = "2016-05-31"
            this.creditObj.organizationId = "MA07RA0J3"
            this.creditObj.realCapital = "100"
            this.creditObj.contactTel = "156****3324"
            this.creditObj.businessScope = "依法组织购买成员所需的水利排灌设备；水利排灌设施、设备的维护；推广应用先进的排灌方法和节水技术；为成员提供与农业水利排灌有关的技术、信息服务（依法须经批准的项目，经相关部门批准后方可开展经营活动）"
            this.creditObj.address = "河北省承德市丰宁满族自治县大滩镇学堂营村5组16号"

            this.creditObj.businessServiceContent_dictText = "水利设备销售、灌溉技术推广"
            this.creditObj.industry = "农、林、牧、渔专业及辅助性活动"
            this.creditObj.isCertification_dictText = "未通过"
            this.creditObj.demonstrationLevel_dictText = "县级示范"
            this.creditObj.employeeCount = "10人"

            this.creditObj.memberCount = "21-50人"
            this.creditObj.flowLand = "50亩以下"
            this.creditObj.industryScale = "中型（50-200万）"
            this.creditObj.zztdgm = "大棚种植"
            this.creditObj.zzpz = "花卉"
            this.creditObj.zzcl = "100-500吨"

            this.creditObj.yztdgm = "工厂化养殖"
            this.creditObj.yzpz = "淡水鱼"
            this.creditObj.yzcl = "500-2000头"

            this.creditObj.wghrz = "0"
            this.creditObj.lscprz = "0"
            this.creditObj.yjcprz = "0"
            this.creditObj.zcsbmc = "无"
          }else{
            debugger
            this.$http.get(`${window.SITE_CONFIG.xinNongYun}cms/openApi/findByBusinessName?businessName=${this.searchVal}`).then(({ data: res }) => {
              if (res.code !== 0) {
                return this.$message.error(res.msg)
              }
              this.creditObj = res.result.records[0];

            }).catch(() => {
              this.$message.error('网络不给力，请稍后重试');
            })
          }
        }
    }
}
</script>
<style lang="scss" scoped>
.flex {
    display: flex;
}
.flex-center {
    display: flex;
    align-items: center;
}
.container {
  width: 100%;
  min-height: 100vh;
  box-sizing: border-box;
  .contain {
    position: relative;
    width: 100%;
    margin: 0 auto;
    box-shadow: 0px 2px 10px 0px rgba(0,0,0,0.1);
    .base-box{
      width: 100%;
      min-height: 246px;
      background: #FFFFFF;
      padding: 16px;
      box-sizing: border-box;
      margin-bottom: 16px;
      .base-tp{
        margin-bottom: 16px;
        .lf-img{
          width: 68px;
          height: 68px;
          background: #F6F7FC;
          padding: 12px;
          box-sizing: border-box;
          margin-right: 24px;
        }
        .rt-box{
          width: 1060px;
          .tp{
            margin-bottom: 16px;
            h3{
              font-size: 20px;
              font-weight: bold;
              color: #14211F;
              max-width: 950px;
              margin-right: 32px;
            }
            .state{
              display: inline-block;
              height: 22px;
              line-height: 22px;
              background: rgba(30, 168, 48, 0.1);
              border-radius: 2px;
              padding: 0 6px;
              box-sizing: border-box;
              font-size: 12px;
              font-weight: 400;
              color: #1EA830;
            }
          }
          .bt{
            font-size: 16px;
            font-weight: 400;
            color: #14211F;
            flex-wrap: wrap;
            .item{
              margin-right: 32px;
              word-break: break-all;
              .span{
                display: inline-block;
                color: #666666;
                white-space: nowrap;
              }
            }
          }
        }
      }
      .base-bt{
        width: 100%;
        padding: 16px 16px 0;
        box-sizing: border-box;
        flex-wrap: wrap;
        background: #FAFAFA;
        .item{
          width: 33%;
          margin-bottom: 16px;
          .span{
            display: inline;
            font-size: 16px;
            font-weight: 400;
            color: #666666;
            white-space: nowrap;
          }
          .cont{
            width: 100%;
            word-break: break-all;
            padding-right: 10px;
            box-sizing: border-box;
          }
          &.item2{
            width: 66%;
          }
        }
      }
    }
    .credit-box{
      width: 100%;
      padding: 0 16px 30px;
      box-sizing: border-box;
      background: #FFFFFF;
      .credit-tip{
        font-size: 16px;
        font-weight: 700;
        color: #14211F;
        padding: 23px 16px;
        box-sizing: border-box;
        border-bottom: 1px solid #F2F2F2;
      }
      .credit-cont{
        .credit-item{
          min-height: 136px;
          padding: 24px 0 14px 16px;
          box-sizing: border-box;
          border-bottom: 1px solid #F2F2F2;
          justify-content: space-between;
          .lf{
            width: 48px;
            height: 48px;
            margin-top: 16px;
          }
          .rt{
            // width: 1088px;
            width: calc(100% - 200px);
            .tip{
              font-size: 16px;
              font-weight: 700;
              color: #14211F;
              margin-bottom: 16px;
            }
            .base-bt{
              width: 100%;
              box-sizing: border-box;
              flex-wrap: wrap;
              .item{
                width: 25%;
                margin-bottom: 10px;
                .span{
                  display: inline;
                  font-size: 16px;
                  font-weight: 400;
                  color: #666666;
                  white-space: nowrap;
                }
                .cont{
                  width: 100%;
                  word-break: break-all;
                  padding-right: 10px;
                  box-sizing: border-box;
                }
              }
            }
          }
        }
      }
    }
  }
}
</style>
