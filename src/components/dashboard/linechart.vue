<template>
 <div class="lineChart" style="width:100%;height:100%;"></div>
</template>

<script>
  export default {
    name: "barChart", 
    data() {
      return {
          newData:''
      }
    },
    watch: {
        data: {
            handler: function (newVal) {
                if (newVal) {
                    this.$nextTick(_ => {
                        this.drawLine()
                    });
                }
            },
            deep: true,
            immediate: true
        }
    },
    props: {
        data: {
            type: Object,
            default: {}
        }
    },
    methods: {
        drawLine(){ 
            var that = this;
            let myChart = this.$echarts.init(this.$el)
            // 绘制图表
            myChart.setOption({
                tooltip: {
                trigger: 'axis',
                //在这里设置
                axisPointer: {
                    type: 'cross',
                    label: {
                    backgroundColor: that.data.bgColor[2]
                    }
                }
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: that.data.xName
                },
                yAxis: {
                    type: 'value',
                    axisLine: { // 坐标轴刻度相关设置。
                        show: true ,
                        alignWithLabel: false ,// 类目轴中在 boundaryGap 为 true 的时候有效，可以保证刻度线和标签对齐。
                        interval: 'auto' , // 坐标轴刻度的显示间隔，在类目轴中有效。默认同 axisLabel.interval 一样。
                        inside: true , // 坐标轴刻度是否朝内，默认朝外。
                        length: 5 , // 坐标轴刻度的长度。
                        lineStyle: { // 刻度线的样式设置。
                            color: "#666", // 刻度线的颜色，默认取 axisTick.lineStyle.color。
                            width: 1 ,
                            type: 'solid' , // (实线：'solid'，虚线：'dashed'，星罗棋布的：'dotted')
                            opacity: 1
                        } 
                    },
                    axisTick:{
                        show:true // 刻度
                    },
                    min:  that.data.min,
                    max:  that.data.max
                },
                series: [
                {
                    data: that.data.yValue,
                    type: 'line',
                    showSymbol: false, // 不显示小圆点
                    smooth: that.data.smooth, // 平滑曲线
                    itemStyle : {  
                        normal : {  
                            color: that.data.bgColor[2],
                            lineStyle:{  
                                color:that.data.bgColor[2]
                            }   
                        }  
                    },  
                    areaStyle: {},
                    areaStyle: {
                    opacity: 0.8,
                    color: this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                        offset: 0,
                        color: that.data.bgColor[0]
                    },
                    {
                        offset: 1,
                        color: that.data.bgColor[1]
                    }
                    ])
                },
                }
                ]
            });
        }
    }
  }
</script>
