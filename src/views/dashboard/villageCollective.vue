<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="container">
      <div class="titleCon">
        <div class="back" @click="toBack">
          <el-image class="img" :src="require('@/assets/img/villageCollective/back.png')" fit="cover"></el-image>
        </div>
        <div class="title">{{searchVal}} <br> <div class="span">村集体经济信用画像</div>  </div>
        <div class="icon" @click="to360">
          <el-image class="img" :src="require('@/assets/img/villageCollective/icon.png')" fit="cover"></el-image>
           360°全域村集体画像
        </div>
      </div>
      
      <div class="top">
        <div class="topLeft">
          <div class="titleCon1">
            <div class="title">村集体经济信用评级</div>
            <div class="jibie">{{villageTotalScoreLevelDesc}}</div>
            <radarchart ref="radarList1" style="width: 100%;height: 344px;"></radarchart>
          </div>
        </div>
        <div class="topRight">
          <div class="titleCon1">
            <div class="title">村集体经济发展指数</div>
            <div class="legend">
              <div> 差<div class="span cha"></div>一般<div class="span yiban"></div> </div>
              <div> 良好<div class="span lianghao"></div>优秀<div class="span youxiu"></div> </div>
            </div>
          </div>
          <!-- <barchart ref="villageScore" style="width: 100%;height: 344px;"></barchart> -->
          
        </div>
      </div>
      <div class="center">
        <div class="titleCon1">
          <div class="title">村经济发展指数详情</div>
          <!-- <div class="icon"><img src="img/villageCollective/position.png" alt=""> 唐山市丰南区大桥镇小桥村</div> -->
        </div>
        <!-- <list :data="centerList" :line="0"></list> -->
      </div>
      <div class="bottom">
        <div class="titleCon1">
          <div class="title">村集体经济发展指数变化趋势</div>
          <ul class="dateList">
            <li :class="{'active':isActive==index}" v-for="(item,index) in dateList" @click="getListByDate(index,item.val)"> {{item.name}}</li>
          </ul>
          <!-- <linechart style="width:100%;height:450px;" :data="regNameList"></linechart> -->
          
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import radarchart from '@/components/dashboard/radarchart'
export default {
  data () {
    return {
      villageTotalScoreLevelDesc:'',
      searchVal:'',
      isActive:0, 
      dateList:[
        {name:'全部',val:'-10000'},
        {name:'90天',val:'90'},
        {name:'半年',val:'180'},
        {name:'1年',val:'365'},
        {name:'3年',val:'1095'},
      ],
      
      radarList : {
        richColor:'#fff',
        areaStyleColor:'rgba(47, 98, 246, 0.5)',
        lineStyleColor:'rgba(45, 98, 255, 1)',
        richNameColor:"#fff",
        series:'rgba(30, 197, 255, 0.7)',
        name:['村资产', '村资金', '村债务', '村经营收入', '村人口'],
        value:[0, 0, 0, 0, 0],
        num : 72
      },
      villageScore : {
        color:[ [],[],[],[],[]],
        name:['村人口发展指数', '村资金发展指数', '村资产发展指数', '村债务指标', '村经营收入发展指数'],
        value:[0, 0, 0, 0, 0] 
      },
      centerList:[
        {title:'村集体资产总额',num:'0',percentage:'0%',bg:'img/villageCollective/bg1.png',color:'#355AED'},
        {title:'村集体近三年平均每年经营收入',num:'0',percentage:'0%',bg:'img/villageCollective/bg2.png',color:'#25C061'},
        {title:'村集体净资产',num:'0',percentage:'0%',bg:'img/villageCollective/bg3.png',color:'#5535ED'},
        {title:'村集体人数',num:'0',percentage:'0%',bg:'img/villageCollective/bg2.png',color:'#25C061'},
        {title:'经营所得占村集体所有收入百分比',num:'0',percentage:'0%',bg:'img/villageCollective/bg4.png',color:'#41AD90'},
        {title:'村集体近三年平均每年总收入',num:'0',percentage:'0%',bg:'img/villageCollective/bg1.png',color:'#355AED'},
        {title:'村集体负债率',num:'0',percentage:'0%',bg:'img/villageCollective/bg6.png',color:'#E86666'},
        {title:'村集体债务总额',num:'0',percentage:'0%',bg:'img/villageCollective/bg5.png',color:'#ED5B35'},
      ],
      regNameList:{
        smooth:false,
        bgColor:['rgba(147, 169, 255, 1)','rgba(255, 255, 255, 0.24)','#2953EF'],
        xName:[],
        yValue:[]
      }
    }
  },
  created(){
    
  },
  mounted: function () {
    this.searchVal = this.$route.query.searchVal;
    this.getByRegName();
   
    // this.getHistoryByRegName('90');
  },
  methods: {
    // 村集体经济发展指数变化趋势
    getListByDate(index,days){
      this.isActive = index;
      this.regNameList={
          smooth:false,
          bgColor:['rgba(147, 169, 255, 1)','rgba(255, 255, 255, 0.24)','#2953EF'],
          xName:[],
          yValue:[]
        }
      this.getHistoryByRegName(days)
    },
    to360(){
      location.href = '/village360.html?searchVal='+this.searchVal
    },
    toBack(){
      location.href = '/credit.html'
    },
    getByRegName() {
      this.$http.get(`http://103.89.185.113:28081/api/economyscore/getByRegName?regName=${this.searchVal}`,{headers:{
               token1:'c0c2efd4a6d14d6dbcd746d4f918e87c'
      }}).then(({ data: res }) => {
        console.log('@@@@@@@',res.data)
        if (res.code !== 0) {
          return this.$message.error(res.msg)
        }
        // 评级
        this.villageTotalScoreLevelDesc = res.data.villageTotalScoreLevelDesc
        // 村集体经济信用评级
        this.radarList.value[0] = res.data.villageAssetScore;	
        this.radarList.value[1] = res.data.villageCashScore;	
        this.radarList.value[2] = res.data.villageLiabilitiesScore;	
        this.radarList.value[3] = res.data.villageIncomeScore;	
        this.radarList.value[4] = res.data.villageFarmerScore;	
        this.radarList.num = res.data.villageTotalScore
        this.$nextTick(()=>{
          this.$refs.radarList1.init(this.radarList)
        });
        
        

        // 村集体经济发展指数
        // let newArr = [0, 0, 0, 0, 0] 
        // newArr[0] = res.data.villageFarmerScore;	
        // newArr[1] = res.data.villageCashScore;	
        // newArr[2] = res.data.villageAssetScore;	
        // newArr[3] = res.data.villageLiabilitiesScore;	
        // newArr[4] = res.data.villageIncomeScore;	
        // newArr.sort(function (a, b) {
        //   return a-b;
        // });
        // newArr.forEach((val,ind) => {
        //   if(val<60){
        //     this.villageScore.color[ind]=[ {offset: 0, color: '#EE2121'}, {offset: 1, color: '#FFFFFF'}]
        //   }else if(60<=val && val<70){
        //     this.villageScore.color[ind]=[ {offset: 0, color: '#FF8428'}, {offset: 1, color: '#FFFFFF'}]
        //   }else if(70<=val&&val<80){
        //     this.villageScore.color[ind]=[ {offset: 0, color: '#39BA90'}, {offset: 1, color: '#FFFFFF'}]
        //   }else if(80<=val&&val<100){
        //     this.villageScore.color[ind]=[ {offset: 0, color: '#4688FF'}, {offset: 1, color: '#FFFFFF'}]
        //   }
        // })
        // this.villageScore.value = newArr
        // this.$refs.villageScore.init(this.villageScore)

        // 村经济发展指数详情
        // this.centerList[0].num = res.data.totalAssetScore;	
        // this.centerList[1].num = res.data.last3yearAvgOperateIncomeScore;	
        // this.centerList[2].num = res.data.totalNetAssetScore;	
        // this.centerList[3].num = res.data.farmerNumScore;	
        // this.centerList[4].num = res.data.operateIncomeRatioScore;	
        // this.centerList[5].num = res.data.last3yearAvgTotalIncomeScore;	
        // this.centerList[6].num = res.data.liabilitiesRatioScore;	
        // this.centerList[7].num = res.data.totalLiabilitiesScore;	

        // this.centerList[0].percentage = res.data.totalAssetRankRatio;	
        // this.centerList[1].percentage = res.data.last3yearAvgOperateIncomeRankRatio;	
        // this.centerList[2].percentage = res.data.totalNetAssetRankRatio;	
        // this.centerList[3].percentage = res.data.farmerNumRankRatio;	
        // this.centerList[4].percentage = res.data.operateIncomeRatioRankRatio;	
        // this.centerList[5].percentage = res.data.last3yearAvgTotalIncomeRankRatio;	
        // this.centerList[6].percentage = res.data.liabilitiesRatioRankRatio;	
        // this.centerList[7].percentage = res.data.totalLiabilitiesRatio;
        
      }).catch(() => {
        this.$message.error('网络不给力，请稍后重试1');
      })
    },
    getHistoryByRegName: function(days) {
      // 全部 days:-1000
      axiosGetRequstBigData('/api/economyscore/getHistoryByRegName',{
        regName: this.searchVal,
        days:days
      }).then(function (res) {
          if(res.code==0){ 
            res.data.reverse().forEach(val => {
              this.regNameList.xName.push(val.statDate)
              this.regNameList.yValue.push(val.villageTotalScore)
            })
          }else{
              this.$message.error(res.msg);
          }
      }.bind(this)).catch(function (err) {
          this.$message.error('网络不给力，请稍后重试');
      }.bind(this))
    }
  },
  components:{
    radarchart
  }
}
</script>

<style lang="scss" scoped> 
  /deep/.el-card__body{
    padding: 0;
  }
.container{
    width: 1400px;
    min-height: 100px;
    margin: 0 auto;
    .titleCon{
        position: relative;   
        margin: 24px 0 50px;     
        .title{
            line-height: 50px;
            text-align: center;
            font-size: 30px;
            font-family: SourceHanSansCN-Medium, SourceHanSansCN;
            color: #355AED;
            margin: 0 auto;
            padding: 40px 10px 0;
            font-weight: bold;
        }
        .icon{
            position: absolute;
            top: 60px;
            right: 80px;
            font-size: 16px;
            font-family: SourceHanSansCN-Regular, SourceHanSansCN;
            font-weight: 400;
            color: #111111;
            cursor: pointer;
            .img{
                width: 19px;
                height: 20px;
                vertical-align: bottom;
            }
        }
        .back{
            position: absolute;
            top: 60px;
            left: 40px;
            font-size: 16px;
            font-family: SourceHanSansCN-Regular, SourceHanSansCN;
            font-weight: 400;
            color: #111111;
            cursor: pointer;
           
            .img{
                width: 35px;
                height: 27px;
                vertical-align: bottom;
            }
        }
    }
    .titleCon1{
        position: relative;   
        padding: 30px 0 0;     
        .title{
            width: 310px;
            height: 32px;
            margin: 0 auto;
            text-align: center;
            line-height: 31px;
            font-size: 18px;
            font-family: SourceHanSansCN-Medium, SourceHanSansCN;
            font-weight: 500;
            color: #FFFFFF;
            letter-spacing: 2px;
            background-image: url('~@/assets/img/villageCollective/titleBg.png');
            background-repeat: no-repeat;
            background-size: 310px 32px;
        }
        
    }
    
    .top{
        width: 100%;
        height: 396px;
        display: flex;
        justify-content: space-between;
        .titleCon1{
            padding-top: 20px !important;
        }
        .topLeft{
            width: 450px;
            height: 396px;
            background: linear-gradient(122deg, #3760F2 0%, #1D17B6 100%);
            box-shadow: 0px 0px 10px 0px rgba(23, 70, 182, 0.4);
            border-radius: 16px;
            .jibie{
                height: 30px;
                font-size: 30px;
                font-family: SourceHanSansCN-Bold, SourceHanSansCN;
                font-weight: bold;
                color: #FFFFFF;
                line-height: 45px;
                letter-spacing: 3px;
                text-align: center;
                margin-top: 10px;
            }
        }
        .topRight{
            width: 925px;
            height: 396px;
            background: #FFFFFF;
            box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);
            border-radius: 16px;
            position: relative;
            .legend{
                position: absolute;
                top: 20px;
                right: 24px;
                text-align: right;
                font-size: 14px;
                font-family: SourceHanSansCN-Regular, SourceHanSansCN;
                font-weight: 400;
                color: #111111;
                .span{
                    display: inline-block;
                    width: 14px;
                    height: 14px;
                    background-color: #EF3232;
                    margin-left: 4px;
                    border-radius: 1px;
                }
                .cha{
                    margin-right: 30px;
                }
                .yiban{
                    background-color: #FF8A31;
                }
                .lianghao{
                    background-color: #3CBB92;
                    margin-right: 30px;
                    margin-top: 14px;
                }
                .youxiu{
                    background-color: #488AFF;
                }
                
                
            }
        }
    }
    .center{
        width: 1400px;
        height: 825px;
        background: #FFFFFF;
        box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        margin: 63px auto;
        .icon{
            position: absolute;
            top: 20px;
            left: 26px;
            font-size: 14px;
            font-family: SourceHanSansCN-Regular, SourceHanSansCN;
            font-weight: 400;
            color: #111111;
            img{
                width: 13px;
                height: 16px;
                vertical-align: bottom;
            }
        }
        .centerBox{
            margin-top: 60px;
            box-sizing: border-box;
            position: relative;
            .imgBox{
                width: 720px;
                height: 439px;
                margin: 0 auto;
                text-align: center;
                position: relative;
                top: 100px;
                .imgc{
                    width: 585px;
                    height: 378px;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%,-50%);
                    animation: myfirst 3s infinite;
                }
                @keyframes myfirst {
                    0% {
                        transform: translate(-50%, -50%);
                    }
                    50% {
                        transform: translate(-50%, -55%);
                    }
                    100% {
                        transform: translate(-50%, -50%);
                    }
                } 
                .imgline{
                    width: 720px;
                    height: 439px;
                    position: absolute;
                    top: 0;
                    left: 0;
                }
            }
            .list{
                .item{
                    width: 210px;
                    text-align: center;
                    position: absolute;
                    
                    .title{
                        font-size: 14px;
                        font-family: SourceHanSansCN-Medium, SourceHanSansCN;
                        font-weight: 500;
                        color: #25C061;
                        .span{
                            display: block;
                            width: 180px;
                            margin: 7px auto 0;
                            border-bottom: 1px solid;
                        }
                    }
                    .bg{
                        width: 180px;
                        height: 76px;
                        margin: 4px auto 0;
                        .num{
                            padding-top: 10px;
                            font-size: 22px;
                            font-family: DINPro-Bold, DINPro;
                            font-weight: bold;
                            color: #FFFFFF;
                            .span.fen{
                                font-size: 14px;
                                font-family: SourceHanSansCN-Regular, SourceHanSansCN;
                                font-weight: 400;
                                color: #FFFFFF;
                            }
                        }
                        .percentage{
                            font-size: 14px;
                            font-family: SourceHanSansCN-Regular, SourceHanSansCN;
                            font-weight: 400;
                            color: #FFFFFF;
                            padding: 10px 0 14px;
                        }
                    }
                }
                .item:first-child{
                    top: 76px;
                    left: 135px;
                }
                .item:nth-child(2){
                    top: 230px;
                    left: 135px;
                }
                .item:nth-child(3){
                    top: 384px;
                    left: 135px;
                }
                .item:nth-child(4){
                    top: -10px;
                    left: 42%;
                }
                .item:nth-child(5){
                    bottom: -210px;
                    left: 43%;
                }
                .item:nth-child(6){
                    top: 76px;
                    right: 135px;
                }
                .item:nth-child(7){
                    top: 230px;
                    right: 135px;
                }
                .item:nth-child(8){
                    top: 384px;
                    right: 135px;
                }
            }
        }
    }
    .bottom{
        width: 1400px;
        height: 616px;
        background: #FFFFFF;
        box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        margin-bottom: 133px;
        .lineChart{
            padding-top: 50px;
        }
        .dateList{
            display: flex;
            position: absolute;
            top: 32px;
            right: 25px;
            li{
                width: 44px;
                height: 24px;
                background: #F1F4FF;
                border-radius: 12px;
                margin-right: 10px;
                font-size: 14px;
                font-family: SourceHanSansCN-Regular, SourceHanSansCN;
                font-weight: 400;
                color: #111111;
                line-height: 24px;
                text-align: center;
                cursor: pointer;
                &.active{
                    background: #3760F2;
                    color: #FFFFFF;
                }
            }
        }
    }
}

</style>
