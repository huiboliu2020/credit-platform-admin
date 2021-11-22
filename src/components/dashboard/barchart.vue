<template>
 <div class="barChart" id="barChart"  style="width:100%;height:100%;"> </div>
</template>

<script>
  export default {
    name: "barChart", 
    data() {
      return {
          newData:''
      }
    },
    methods: {
        init(obj) {
            this.newData = obj
            this.drawBar();
        },
        drawBar(){ 
            var that = this;
            let myChart = this.$echarts.init(document.getElementById('barChart'))
            let arrData=[];
            that.newData.value.forEach((val,key) => {
                arrData.push({
                value: val,
                itemStyle: {
                    normal: {
                        barBorderRadius: [10, 10, 0, 0],
                        color: new this.$echarts.graphic.LinearGradient(
                            0, 0, 0, 1,
                            that.newData.color[key]
                        )
                    }
                }
                })
            });
            // 绘制图表
            myChart.setOption({
                xAxis: {
                "show" : true,
                "axisLine":{       //轴
                    "show":false
                },
                "axisTick":{       //轴刻度线
                    "show":false
                },
                "splitLine": {     //网格线
                    "show": false
                },
                type: 'category',
                data: that.newData.name,
                axisLabel: {
                    textStyle: {
                        color: '#111111',
                        fontSize:'12',
                        itemSize:''
                    }
                }, 
                },
                yAxis: {
                "show" : false,
                type: 'value' 
                },
                series: [
                {
                    data:arrData,
                    type: 'bar',
                    barWidth:'48%',
                    itemStyle: {
                　　normal: {
                　　　　label: {
                　　　　　　show:true,//是否显示 
                　　　　　　position: 'top',//显示位置 
                　　　　　　textStyle: { //文字样式
                　　　　　  　color: '#333',
                            fontWeight:500
                　　　　    },
                    　　　　formatter: function(params) {//核心部分 formatter 可以为字符串也可以是回调 
                    　　　　　　if(params.value){//如果当前值存在则拼接
                    　　　　　　　　return params.value + '分' 
                    　　　　　　}else{//否则返回个空
                    　　　　　　　　return '';
                    　　　　　　}
                    　　　　}
                    　　} 
                　　}
                　  }
                }
                ]
            });
            }
            
    } 
  }
</script>
