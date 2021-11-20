<template>
 <div class="centerBox">
    <div class="imgBox"> 
    <el-image class="img imgc" :src="require('@/assets/img/villageCollective/center.png')" fit="cover"></el-image>
    <el-image class="img imgline" v-if="line==1"  :src="require('@/assets/img/villageCollective/line1.png')" fit="cover"></el-image>
    <el-image class="img imgline" v-else :src="require('@/assets/img/villageCollective/line.png')" fit="cover"></el-image>
    </div>
    <ul class="list">
    <li class="item" v-for="(item,index) in data" :key="index">
        <div  class="title" :style="{ 'color': item.color}">
        {{item.title}}
        <span :style="{ 'borderColor': item.color}"></span>
        </div>
        <div  class="bg" :style="{ background: 'url('+item.bg+')', 'background-size': 'cover' }" >
        <div class="num">  <span :id="'num'+index">{{item.num}}</span> <span class="fen">分</span></div>
        <div class="percentage"> 河北省前{{item.percentage}}</div>
        </div>
    </li>
    </ul>
</div>
</template>

<script>
  export default {
    name: "list", 
    data() {
      return {
      }
    },
    props: {
        data: {
            type: Array,
            default: []
        } ,
        line:{
            type: Number,
            default:""
        }
    },
    watch: {
        data: {
            handler: function (newVal) {
                if (newVal) {
                this.data = newVal
                this.NumDynamic('num0', 50, 0,this.data[0].num)
                this.NumDynamic('num1', 50, 0,this.data[1].num)
                this.NumDynamic('num2', 50, 0,this.data[2].num)
                this.NumDynamic('num3', 50, 0,this.data[3].num)
                this.NumDynamic('num4', 50, 0,this.data[4].num)
                this.NumDynamic('num5', 50, 0,this.data[5].num)
                this.NumDynamic('num6', 50, 0,this.data[6].num)
                this.NumDynamic('num7', 50, 0,this.data[7].num)
                }
            },
            deep: true
        }
    },
    methods: {
        NumDynamic(ID,speed,begin,value){
            var span1 = document.getElementById(ID);
            span1.innerText = 0;
            var value1 = value
            if(value>0){
                var num = begin?begin:0;
                var t = setInterval(function(){
                    num++;
                    // console.log(num)
                    span1.innerText = num;
                    if(num==value1.split('.')[0]){
                    span1.innerText = value;
                        clearInterval(t);
                    }
                },speed);
            }else{
                span1.innerText = value;
            }
        }
    } 
  }
</script>
<style lang="scss" scoped>
ul,li{
    padding:0;
    margin:0;
    list-style:none;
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
</style>
