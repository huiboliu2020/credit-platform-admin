<template>
  <el-card shadow="never" class="aui-card--fill">
    <div class="container">
      <div class="titleCon">
        <div class="title">{{searchVal}} <br> <div class="span">360°全域村集体画像</div>  </div>
        <div class="icon" @click="to360">
          <el-image class="img" :src="require('@/assets/img/villageCollective/icon.png')" fit="cover"></el-image> 村集体经济信用画像 
        </div>
      </div>
      <div class="publicCon top box1">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">村集体经济信用评级</div>
            <div class="jibie">{{villageTotalScoreLevelDesc}}</div>
            <radarchart ref="radarList" style="width: 100%;height: 344px;"></radarchart>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">村集体经济发展指数</div>
            <div class="legend">
                <div> 差<div class="span cha"></div>一般<div class="span yiban"></div> </div>
                <div> 良好<div class="span lianghao"></div>优秀<div class="span youxiu"></div> </div>
            </div>
          </div>
          <barchart ref="villageScore" style="width: 100%;height: 344px;"></barchart>
        </div>
      </div>
      <div class="publicCon box2">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">村集体信用本月变化</div>
            <gaugechart1 style="width: 80%;height:400px;margin: 0 auto;"></gaugechart1>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">村集体信用指数详细变化</div>
          </div>
          <linechart style="width:100%;height:450px;" :data="regNameList"></linechart>
        </div>
      </div>
      <div class="publicCon box3">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">村经济发展综合指数</div>
              <gaugechart :data1="faZhanZongHeZhiShu" :index="0" style="width: 90%;height:350px;margin: 80px auto 0;"></gaugechart>
              <div class="drawgaugeTxt">信用村创建举措 <div class="span">{{zuZhiHuaXiang.num[0].value}} </div>分</div>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">村经济发展指数详情</div>
          </div>
          <list :data="centerList" :line="1"></list>
        </div>
      </div>
      <div class="publicCon box4">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">信用户发展指数</div>
          </div>
          <!-- <ringchart2 style="width: 100%;height: 400px;"></ringchart2> -->
          <div class="bingTu">
            <el-image class="img bingTu1" :src="require('@/assets/img/villageCollective/quan1.png')" fit="cover"></el-image>
            <el-image class="img bingTu2" :src="require('@/assets/img/villageCollective/quan2.png')" fit="cover"></el-image>
            <el-image class="img bingTu3" :src="require('@/assets/img/villageCollective/quan3.png')" fit="cover"></el-image>
            <div class="centerBg">
              <div class="num">85.28 <div class="span">%</div> </div>
              <div class="pingJi">信用户占比</div>
            </div>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">信用户统计详情</div>
          </div>
          <div id="piechart" style="width: 100%;height: 450px;"></div>
        </div>
      </div>
      <div class="publicCon box5">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">村组织领导能力指数</div> 
          </div>
          <ringchart1 :data="faZhanZhiShu" style="width: 100%;height:400px;"></ringchart1>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">村集体组织能力画像</div>
            <div class="legend">
              <div> 差<div class="span cha"></div>一般<div class="span yiban"></div> </div>
              <div> 良好<div class="span lianghao"></div>优秀<div class="span youxiu"></div> </div>
            </div>
          </div>
          <div class="gaugeBox">
            <div>
              <gaugechart :data1="zuZhiHuaXiang" :index="0" style="width: 305px;height:250px;"></gaugechart>
              <div class="drawgaugeTxt">信用村创建举措<div class="span">{{zuZhiHuaXiang.num[0].value}} 分</div></div>
            </div>
            <div>
              <gaugechart :data1="zuZhiHuaXiang" :index="1" style="width: 305px;height:250px;"></gaugechart>
              <div class="drawgaugeTxt">村集体经济收入水平<div class="span">{{zuZhiHuaXiang.num[1].value}}分</div></div>
            </div>
            <div>
              <gaugechart :data1="zuZhiHuaXiang" :index="2" style="width: 305px;height:250px;"></gaugechart>
              <div class="drawgaugeTxt">村集体领导支持金融工作<div class="span">{{zuZhiHuaXiang.num[2].value}}分</div></div>
            </div>
          </div>
        </div>
      </div>
      <div class="publicCon box6">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">村民遵规守纪评价</div>
            <ringchart1 :data="shoujipinglun" style="width: 100%;height:400px;"></ringchart1>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">村民遵规守纪评价画像</div>
            <div class="legend">
              <div> 村不良贷款水平 <el-image class="img" :src="require('@/assets/img/villageCollective/bolang1.png')" fit="cover"></el-image> </div>
              <div> 村民失信 <el-image class="img" :src="require('@/assets/img/villageCollective/bolang2.png')" fit="cover"></el-image> </div>
            </div>
          </div>
          <!-- <linechartmore style="width:90%;height:350px;margin: 30px auto 0;" :data="zuiGuiShouJiList"></linechartmore> -->
        </div>
      </div>
      <div class="publicCon box7">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">农户信贷履约指数</div>
            <div class="bingTu">
              <el-image class="img bingTu1" :src="require('@/assets/img/villageCollective/xinDaiBg.png')" fit="cover"></el-image>
              <div class="centerBg">
                <div class="num">72.12 <div class="span">分</div> </div>
                <div class="pingJi">优秀</div>
              </div>
            </div>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">农户信贷履约画像</div>
          </div>
          <div class="centerBox">
            <div class="imgBox">
              <el-image class="img imgc" :src="require('@/assets/img/villageCollective/farmer.png')" fit="cover"></el-image>
              <el-image class="img imgline" :src="require('@/assets/img/villageCollective/line2.png')" fit="cover"></el-image>
            </div>
            <ul class="list">
              <li class="item" v-for="(item,index) in farmerList" :key="index">
                <div  class="bg">
                  <div class="percentage"> {{item.title}}</div>
                  <div class="num">  <span :id="'num'+index">{{item.num}}</span> <span class="fen">户</span></div>
                </div>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
      <div class="publicCon box8">
        <div class="publicConL topLeft publicBg">
          <div class="titleCon1">
            <div class="title">村民信用评价比例</div>
            <!-- <ringchart style="width: 100%;height:500px;"></ringchart> -->
            <div class="bingTu">
              <el-image class="img bingTu1" :src="require('@/assets/img/villageCollective/bing1.png')" fit="cover"></el-image>
              <el-image class="img bingTu2" :src="require('@/assets/img/villageCollective/bing2.png')" fit="cover"></el-image>
              <div class="centerBg">
                <div class="num">85.28 <span>%</span> </div>
                <div class="pingJi">优秀</div>
              </div>
            </div>
          </div>
        </div>
        <div class="publicConR topRight">
          <div class="titleCon1">
            <div class="title">村民信用评价变化曲线</div>
          </div>
          <linechart style="width:100%;height:480px;" :data="xinYongPingJiaList"></linechart>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import radarchart from '@/components/dashboard/radarchart'
import barchart from '@/components/dashboard/barchart'
import list from '@/components/dashboard/list'
import linechart from '@/components/dashboard/linechart'
import gaugechart1 from '@/components/dashboard/gaugechart1'
import gaugechart from '@/components/dashboard/gaugechart'
import ringchart1 from '@/components/dashboard/ringchart1'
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
        areaStyleColor:'rgba(187, 204, 255, 1)',
        lineStyleColor:'RGBA(201, 215, 255, 1)',
        richNameColor:"#000000",
        series:'rgba(47, 98, 246, 1)',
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
        {title:'村集体资产总额',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg1.png'),color:'#355AED'},
        {title:'村集体近三年平均每年经营收入',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg2.png'),color:'#25C061'},
        {title:'村集体净资产',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg3.png'),color:'#5535ED'},
        {title:'村集体人数',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg2.png'),color:'#25C061'},
        {title:'经营所得占村集体所有收入百分比',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg4.png'),color:'#41AD90'},
        {title:'村集体近三年平均每年总收入',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg1.png'),color:'#355AED'},
        {title:'村集体负债率',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg6.png'),color:'#E86666'},
        {title:'村集体债务总额',num:'0',percentage:'0%',bg:require('../../assets/img/villageCollective/bg5.png'),color:'#ED5B35'},
      ],
      // 村经济发展综合指数
      faZhanZongHeZhiShu:{
        color:['#126EF4','#1FFB81','#FFE060','#FF1C16'],
        fontColor:"auto",
        keDuColor:"#656565",
        num:[
          {value: '30'},
          {value: '77'},
          {value: '88'}
        ]
      },
      // 村集体信用指数详细变化
      regNameList:{
        smooth:false,
        bgColor:['rgba(147, 169, 255, 1)','rgba(255, 255, 255, 0.24)','#2953EF'],
        xName:[],
        yValue:[]
      },
      // 信用户统计详情
      xinYongList:{
        colorList: ['#F76B1C', '#1B8FA6', '#1B2BC9', '#ED1212'],
        dataList:[
          { 'name': 'A级：14户', 'value': 14 },
          { 'name': 'AA级：9户', 'value': 9 },
          { 'name': 'AAA级：5户', 'value': 5 },
          { 'name': '非信用户：23户', 'value': 23 } 
        ],
        total:100
      },
      index : 0,
      // 村集体组织能力画像
      zuZhiHuaXiang:{
        color:['#126EF4','#1FFB81','#FFE060','#fd666d'],
        fontColor:"auto",
        keDuColor:"#656565",
        num:[
          {value: '30'},
          {value: '77'},
          {value: '88'}
        ]
      },
      // 村组织领导能力指数
      faZhanZhiShu:{
        pingJi:'优秀',
        total:100,
        num1:34,
        num2:66,
        color:['#F2AF46','#FF1313']
      },
      // 村民遵规守纪评价
      shoujipinglun:{
        pingJi:'良好',
        total:100,
        num1:30,
        num2:70,
        color:['#F2AF46','#7BFF13']
      },
      // 村民遵规守纪评价画像
      zuiGuiShouJiList:{
        smooth: true,
        bgColor:['#1545F1','#FD3C20'],
        legend: ['村不良贷款水平', '村民失信'],
        xName: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        yValue1:[100, 32, 44, 23, 52, 30, 32,52, 92, 31, 34, 55],
        yValue2:[52, 90, 30, 63, 12, 10, 15,82, 32, 90, 34, 60]
      },
      // 农户信贷履约画像
      farmerList:[
        {title:'白名单-农户',num:'0',percentage:'0%',bg:'img/villageCollective/bg1.png',color:'#355AED'},
        {title:'白名单-农业经营主体',num:'0',percentage:'0%',bg:'img/villageCollective/bg2.png',color:'#25C061'},
        {title:'黑名单-农户',num:'0',percentage:'0%',bg:'img/villageCollective/bg3.png',color:'#5535ED'},
        {title:'黑名单-农业经营主体',num:'0',percentage:'0%',bg:'img/villageCollective/bg2.png',color:'#25C061'}
      ],
      // 村民信用评价变化曲线
      xinYongPingJiaList:{
        smooth: true,
        bgColor:['rgba(255, 0, 0, 1)','rgba(255, 255, 255, 0.24)','#FF0000'],
        xName: ['20210811', '20210812', '20210813', '20210814', '20210815', '20210816', '20210817'],
        yValue:[0.1, 0.32, 0.9, 0.4, 0.12, 0.30, 0.2]
      }
    }
  },
  created(){
    
  },
  mounted() {
    this.searchVal = this.$route.query.searchVal;
    this.getByRegName();
    this.getHistoryByRegName('90');
    this.drawPie();
  },
 methods: {
    to360(){
      this.$router.push({ path:'/villageCollective', query:{ searchVal:this.searchVal } });
    },
      // 村集体经济发展指数变化趋势
    getListByDate(index,days){
      this.isActive = index;
      this.regNameList={
          xName:[],
          yValue:[]
        }
      this.getHistoryByRegName(days)
    },
    getByRegName() {
      this.$http.get(`http://103.89.185.113:28081/api/economyscore/getByRegName?regName=${this.searchVal}`,{headers:{
               token1:'c0c2efd4a6d14d6dbcd746d4f918e87c'
      }}).then(({ data: res }) => {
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
          this.$refs.radarList.init(this.radarList)
        });
        // 村集体经济发展指数
        let newArr = [0, 0, 0, 0, 0] 
        newArr[0] = res.data.villageFarmerScore;	
        newArr[1] = res.data.villageCashScore;	
        newArr[2] = res.data.villageAssetScore;	
        newArr[3] = res.data.villageLiabilitiesScore;	
        newArr[4] = res.data.villageIncomeScore;	
        newArr.sort(function (a, b) {
          return a-b;
        });
        newArr.forEach((val,ind) => {
          if(val<60){
            this.villageScore.color[ind]=[ {offset: 0, color: '#EE2121'}, {offset: 1, color: '#FFFFFF'}]
          }else if(60<=val && val<70){
            this.villageScore.color[ind]=[ {offset: 0, color: '#FF8428'}, {offset: 1, color: '#FFFFFF'}]
          }else if(70<=val&&val<80){
            this.villageScore.color[ind]=[ {offset: 0, color: '#39BA90'}, {offset: 1, color: '#FFFFFF'}]
          }else if(80<=val&&val<100){
            this.villageScore.color[ind]=[ {offset: 0, color: '#4688FF'}, {offset: 1, color: '#FFFFFF'}]
          }
        })
        this.villageScore.value = newArr
        this.$nextTick(()=>{
          this.$refs.villageScore.init(this.villageScore)
        });
       

        // 村经济发展指数详情
        this.centerList[0].num = res.data.totalAssetScore;	
        this.centerList[1].num = res.data.last3yearAvgOperateIncomeScore;	
        this.centerList[2].num = res.data.totalNetAssetScore;	
        this.centerList[3].num = res.data.farmerNumScore;	
        this.centerList[4].num = res.data.operateIncomeRatioScore;	
        this.centerList[5].num = res.data.last3yearAvgTotalIncomeScore;	
        this.centerList[6].num = res.data.liabilitiesRatioScore;	
        this.centerList[7].num = res.data.totalLiabilitiesScore;	

        this.centerList[0].percentage = res.data.totalAssetRankRatio;	
        this.centerList[1].percentage = res.data.last3yearAvgOperateIncomeRankRatio;	
        this.centerList[2].percentage = res.data.totalNetAssetRankRatio;	
        this.centerList[3].percentage = res.data.farmerNumRankRatio;	
        this.centerList[4].percentage = res.data.operateIncomeRatioRankRatio;	
        this.centerList[5].percentage = res.data.last3yearAvgTotalIncomeRankRatio;	
        this.centerList[6].percentage = res.data.liabilitiesRatioRankRatio;	
        this.centerList[7].percentage = res.data.totalLiabilitiesRatio;
        
      }).catch(() => {
        this.$message.error('网络不给力，请稍后重试1');
      })
    },
    getHistoryByRegName(days) {
      // 全部 days:-1000
      this.$http.get(`http://103.89.185.113:28081/api/economyscore/getHistoryByRegName?regName=${this.searchVal}&days=${days}`,{headers:{
               token1:'c0c2efd4a6d14d6dbcd746d4f918e87c'
      }}).then(({ data: res }) => {
        if (res.code !== 0) {
          return this.$message.error(res.msg)
        }
        res.data.reverse().forEach(val => {
          this.regNameList.xName.push(val.statDate)
          this.regNameList.yValue.push(val.villageTotalScore)
        })
        
      }).catch(() => {
        this.$message.error('网络不给力，请稍后重试1');
      })
    },
    drawPie(){ 
        var that = this;
        let myChart = that.$echarts.init(document.getElementById('piechart'))
        // 绘制图表
        myChart.setOption({
          title: {
            text: "84%",
            subtext: '完成部门占比',
            x: 'center',
            y: 'center',
            textStyle: {
                color: "#000",
                fontSize: 30,
                fontWeight: 'normal'
            },
            subtextStyle: {
                color: "#000",
                fontSize: 14,
                fontWeight: 'normal'
            }
        },
        tooltip: {
            trigger: 'item'
        },
        color: [that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
              offset: 0,
              color: '#FAD961'
          },
          {
              offset: 0.9,
              color: '#F76B1C'
          }]), that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
              offset: 0,
              color: '#34C39C'
          },
          {
              offset: 0.9,
              color: '#1B8FA6'
          }]), that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
              offset: 0,
              color: '#366FFF'
          },
          {
              offset: 0.9,
              color: '#1B2BC9'
          }]), that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
              offset: 0,
              color: '#FF8343'
          },
          {
              offset: 0.9,
              color: '#ED1212'
          }])],
        series: [{
            type: 'pie',
            center: ['50%', '50%'],
            radius: ['35%', '55%'],
            clockwise: true,
            avoidLabelOverlap: true,
            hoverOffset: 15,
            label: {
                show: true,
                position: 'outside',
                formatter: '{a|{b}：{d}%}\n{hr|}',
                rich: {
                    hr: {
                        backgroundColor: 't',
                        borderRadius: 3,
                        width: 3,
                        height: 3,
                        padding: [3, 3, 0, -12]
                    },
                    a: {
                        padding: [-30, 15, -20, 15]
                    }
                }
            },
            labelLine: {
                normal: {
                    length: 20,
                    length2: 30,
                    lineStyle: {
                        width: 1
                    }
                }
            },
            data:  that.xinYongList.dataList
        }]
    });
  },
},
  components:{
    radarchart,barchart,list,linechart,gaugechart1,gaugechart,ringchart1
  }
}
</script>


<style lang="scss" scoped> 
  /deep/.el-card__body{
    padding: 0;
  }
  ul,li{
    margin: 0;
    padding: 0;
    list-style: none;
  }
.container{
    width: 1400px;
    min-height: 100px;
    margin: 0 auto;
     // 公共部分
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
    }
    .publicCon{
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: space-between;
        box-sizing: border-box;
        .publicConL{
            width: 450px;
            height: 100%; 
            border-radius: 16px;
            box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);
            border-radius: 16px;
        }
        .publicConR{
            width: 925px;
            height: 100%; 
            border-radius: 16px;
            background: #FFFFFF;
            box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);
            border-radius: 16px;
        }
    }
    .publicBg{
        width: 100%;
        height: 100%;
        background: linear-gradient(137deg, #FFFFFF 0%, #E1E9FF 100%);
        box-shadow: 0px 0px 10px 0px rgba(23, 70, 182, 0.4);
        border-radius: 16px;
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
            background: linear-gradient(137deg, #FFFFFF 0%, #E1E9FF 100%);
            box-shadow: 0px 0px 10px 0px rgba(23, 70, 182, 0.4);
            border-radius: 16px;
            .jibie{
                height: 30px;
                font-size: 30px;
                font-weight: bold;
                color: #115AD9;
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
    .box1{
        height: 396px;
        margin-bottom: 33px;
    }
    .box2{
        height: 542px;
        margin-bottom: 33px;
    }
    .box3{
        height: 620px;
        margin-bottom: 33px;
        .titleCon1{
            padding: 20px 0 !important;
        }
        .drawgaugeTxt{ 
            position: absolute;
            top: 86%;
            left: 34%;
            font-size: 14px;
            font-weight: 500;
            color: #070707;
            text-align: center;
            .span{
                display:inline-block;
                font-size: 20px;
                font-weight: bold;
            }
        }
        .centerBox{
            box-sizing: border-box;
            position: relative;
            .imgBox{
                width: 517px;
                height: 324px;
                margin: 0 auto;
                text-align: center;
                position: relative;
                top: 100px;
                .imgc{
                    width: 340px;
                    height: 196px;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%,-50%);
                    animation: dongHua 3s infinite;
                }
                @keyframes dongHua {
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
                    width: 517px;
                    height: 324px;
                    position: absolute;
                    top: 0;
                    left: 0;
                }
            }
            .list{
                .item{
                    width: 150px;
                    text-align: center;
                    position: absolute;
                    
                    .title{
                        font-size: 14px;
                        font-weight: 500;
                        color: #25C061;
                        .span{
                            display: block;
                            width: 147px;
                            margin: 7px auto 0;
                            border-bottom: 1px solid;
                        }
                    }
                    .bg{
                        width: 147px;
                        height: 62px;
                        margin: 4px auto 0;
                        .num{
                            font-size: 22px;
                            font-weight: bold;
                            color: #FFFFFF;
                            line-height: 28px;
                            padding-top: 6px;
                            .span.fen{
                                display: inline-block;
                                font-size: 14px;
                                font-weight: 400;
                                color: #FFFFFF;
                            }
                        }
                        .percentage{
                            font-size: 12px;
                            font-weight: 400;
                            color: #FFFFFF;
                            padding-top: 3px;
                        }
                    }
                }
                .item:first-child{
                    top: 64px;
                    left: 46px;
                }
                .item:nth-child(2){
                    top: 204px;
                    left: 46px;
                }
                .item:nth-child(3){
                    top: 364px;
                    left: 46px;
                }
                .item:nth-child(4){
                    top: 4px;
                    left: 42%;
                }
                .item:nth-child(5){
                    bottom: -210px;
                    left: 43%;
                }
                .item:nth-child(6){
                    top: 55px;
                    right: 46px;
                }
                .item:nth-child(7){
                    top: 230px;
                    right: 46px;
                }
                .item:nth-child(8){
                    top: 370px;
                    right: 46px;
                }
            }
        }
    }
    .box4{
        height: 528px;
        margin-bottom: 33px;
        .bingTu{
            width: 100%;
            height: 480px;
            position: relative;
            .bingTu1{
                width: 304px;
                height: 308px;
                position: absolute;
                top:50%;
                left:50%;
                margin-left:-152px;
                margin-top:-154px;
                transform: translate(-50%,-50%);
                animation: myfirst2 10s infinite linear;

            }
            @keyframes myfirst2 {
                from {transform: rotate(0deg);}
                to {transform: rotate(359deg);}
            } 
            .bingTu2{
                width: 269px;
                height: 269px;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 999;
            }
            .bingTu3{
                width: 229px;
                height: 228px;
                position: absolute;
                top: 50%;
                left: 50%;
                margin-left:-115px;
                margin-top:-114px;
                z-index: 999;
                animation: myfirst3 10s infinite linear;
            }
            @keyframes myfirst3 {
                from {transform: rotate(0deg);}
                to {transform: rotate(-359deg);}
            } 
            .centerBg{
                width: 202px;
                height: 199px;
                border-radius: 50%;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 998;
            }
            .num{
                font-size: 50px;
                font-family: DINPro-Bold, DINPro;
                font-weight: bold;
                color: #3251E6;
                line-height: 93px;
                letter-spacing: -3px;
                padding-top: 45px;
                padding-left: 29px;
                .span{
                    display: inline;
                    font-size: 14px;
                }
            }
            .pingJi{
                font-size: 16px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #3251E6;
                position: absolute;
                top: 75%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
        }
    }
    .box5{
        height: 427px;
        margin-bottom: 33px;
        .gaugeBox{
            display: flex;
            justify-content: space-between;
            margin-top: 40px;
            text-align: center;
            .drawgaugeTxt{
                font-size: 14px;
                font-family: SourceHanSansCN-Medium, SourceHanSansCN;
                font-weight: 500;
                color: #111111;
                line-height: 21px;
                .span{
                    display: inline-block;
                    font-size: 20px;
                    font-family: SourceHanSansCN-Medium, SourceHanSansCN;
                    font-weight: 500;
                    color: #111111;
                }
            }
        }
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
                background-color: #126EF4;
                margin-left: 8px;
                border-radius: 50%;
            }
            .cha{
                margin-right: 30px;
            }
            .yiban{
                background-color: #1FFB81;
            }
            .lianghao{
                background-color: #FFE060;
                margin-right: 30px;
                margin-top: 14px;
            }
            .youxiu{
                background-color: #fd666d;
            }
        }
    }
    .box6{
        height: 490px;
        margin-bottom: 33px;
        .legend{
            position: absolute;
            top: 10px;
            right: 24px;
            text-align: right;
            font-size: 14px;
            font-family: SourceHanSansCN-Regular, SourceHanSansCN;
            font-weight: 400;
            color: #111111;
            .img{
                width: 60px;
                height: 16px;
                margin-left: 20px;
                margin-top: 10px;
            }
        }
    }
    .box7{
        height: 490px;
        margin-bottom: 33px;
        .bingTu{
            width: 100%;
            height: 420px;
            position: relative;
            .bingTu1{
                width: 303px;
                height: 253px;
                position: absolute;
                top:50%;
                left:50%;
                transform: translate(-50%,-50%);
            }
            .centerBg{
                width: 175px;
                height: 175px;
                background: linear-gradient(259deg, #5E93FF 0%, #4852FF 100%);
                border-radius: 50%;
                position: absolute;
                top: 55%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 998;
                color: #FFFFFF;
            }
            .num{
                font-size: 40px;
                font-family: DINPro-Bold, DINPro;
                font-weight: bold;
                margin-top: 55px;
                letter-spacing: -2px;
                margin-left: 28px;
                .span{
                    display: inline;
                    font-size: 14px;
                }
            }
            .pingJi{
                font-size: 16px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                position: absolute;
                top: 72%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
        }
        .centerBox{
            box-sizing: border-box;
            position: relative;
            .imgBox{
                width: 720px;
                height: 439px;
                margin: 0 auto;
                text-align: center;
                position: relative;
                .imgc{
                    width: 126px;
                    height: 382px;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%,-50%);
                }
                .imgline{
                    width: 276px;
                    height: 115px;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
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
                        margin: 4px auto 0;
                        width: 148px;
                        height: 75px;
                        background: #ED3535;
                        border-radius: 8px;
                        .num{
                            font-size: 22px;
                            font-family: DINPro-Bold, DINPro;
                            font-weight: bold;
                            color: #FFFFFF;
                            span.fen{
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
                            padding: 10px 0;
                        }
                    }
                     
                }
                .item:first-child{
                    top: 76px;
                    left: 135px;
                    .bg{
                        background: #355AED;
                        box-shadow: 0px 0px 10px 0px rgba(23, 70, 182, 0.4), 0px 0px 15px 0px rgba(115, 132, 192, 0.2);
                        border-radius: 8px;
                    }
                }
                .item:nth-child(2){
                    top: 276px;
                    left: 135px;
                    .bg{
                        background: #355AED;
                        box-shadow: 0px 0px 10px 0px rgba(23, 70, 182, 0.4), 0px 0px 15px 0px rgba(115, 132, 192, 0.2);
                        border-radius: 8px;
                    }
                }
                .item:nth-child(3){
                    top: 76px;
                    right: 135px;
                }
                .item:nth-child(4){
                    top: 276px;
                    right: 135px;
                }
            }
        }
    }
    .box8{
        height: 542px;
        margin-bottom: 33px;
        .bingTu{
            width: 100%;
            height: 480px;
            position: relative;
            .bingTu1{
                width: 274px;
                height: 274px;
                position: absolute;
                top:50%;
                left:50%;
                margin-left:-137px;
                margin-top:-137px;
                transform: translate(-50%,-50%);
                animation: myfirst 15s infinite linear;

            }
            @keyframes myfirst {
                from {transform: rotate(0deg);}
                to {transform: rotate(359deg);}
            } 
            .bingTu2{
                width: 182px;
                height: 179px;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 999;
            }
            .centerBg{
                width: 202px;
                height: 199px;
                border-radius: 50%;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 998;
                background: #DBE9FF;
            }
            .num{
                font-size: 38px;
                font-family: DINPro-Bold, DINPro;
                font-weight: bold;
                color: #355AED;
                padding-top: 66px;
                padding-left: 44px;
                .span{
                    display: inline;
                    font-size: 14px;
                }
            }
            .pingJi{
                font-size: 16px;
                font-family: PingFangSC-Semibold, PingFang SC;
                font-weight: 600;
                color: #355AED;
                position: absolute;
                top: 70%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
        }
    }
}
</style>
<style lang="scss"> 
  .box3{
    .centerBox{
        box-sizing: border-box;
        position: relative;
        .imgBox{
            width: 517px;
            height: 324px;
            margin: 0 auto;
            text-align: center;
            position: relative;
            top: 100px;
            .imgc{
                width: 340px;
                height: 196px;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%,-50%);
                animation: dongHua 3s infinite;
            }
            @keyframes dongHua {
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
                width: 517px;
                height: 324px;
                position: absolute;
                top: 0;
                left: 0;
            }
        }
        .list{
            .item{
                width: 150px;
                text-align: center;
                position: absolute;
                
                .title{
                    font-size: 14px;
                    font-weight: 500;
                    color: #25C061;
                    .span{
                        display: block;
                        width: 147px;
                        margin: 7px auto 0;
                        border-bottom: 1px solid;
                    }
                }
                .bg{
                    width: 147px;
                    height: 62px;
                    margin: 4px auto 0;
                    .num{
                        font-size: 22px;
                        font-weight: bold;
                        color: #FFFFFF;
                        line-height: 28px;
                        padding-top: 6px;
                        .span.fen{
                            display: inline-block;
                            font-size: 14px;
                            font-weight: 400;
                            color: #FFFFFF;
                        }
                    }
                    .percentage{
                        font-size: 12px;
                        font-weight: 400;
                        color: #FFFFFF;
                        padding-top: 3px;
                    }
                }
            }
            .item:first-child{
                top: 64px;
                left: 46px;
            }
            .item:nth-child(2){
                top: 204px;
                left: 46px;
            }
            .item:nth-child(3){
                top: 364px;
                left: 46px;
            }
            .item:nth-child(4){
                top: 4px;
                left: 42%;
            }
            .item:nth-child(5){
                bottom: -210px;
                left: 43%;
            }
            .item:nth-child(6){
                top: 55px;
                right: 46px;
            }
            .item:nth-child(7){
                top: 230px;
                right: 46px;
            }
            .item:nth-child(8){
                top: 370px;
                right: 46px;
            }
        }
    }
}
</style>