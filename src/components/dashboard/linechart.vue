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
                type: 'value'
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
