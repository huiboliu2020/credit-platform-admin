<template>
  <div class="lineChart" style="width:100%;height:100%;"></div>
</template>

<script>
export default {
  name: "drawgauge",
  data() {
    return {
      newData: "",
    };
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
        let myChart = that.$echarts.init(this.$el)
        let option = {
          tooltip: {
            trigger: 'axis'
          },
          // legend: {
          //   data: that.data.legend
          // },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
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
              name: that.data.legend[0],
              type: 'line',
              // stack: 'Total', // 总量堆叠
              showSymbol: false, // 不显示小圆点
              smooth: true, // 平滑曲线
              data: that.data.yValue1,
              itemStyle : {  
                normal : {  
                    color: that.data.bgColor[0],
                    lineStyle:{  
                        color:that.data.bgColor[0],
                        width: 4
                    }   
                }  
              }
            },
            {
              name: that.data.legend[1],
              type: 'line',
              // stack: 'Total',
              showSymbol: false, // 不显示小圆点
              smooth: true, // 平滑曲线
              data: that.data.yValue2,
              itemStyle : {  
                normal : {  
                    color: that.data.bgColor[1],
                    lineStyle:{  
                        color:that.data.bgColor[1],
                        width: 4
                    }   
                }  
              }
            } 
          ]
        };
        // 绘制图表
        myChart.setOption(option);
      }
    },
};
</script>
