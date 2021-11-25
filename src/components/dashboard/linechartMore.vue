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
                    shadowColor: 'rgba(0, 0, 0, 0.2)',
                    shadowBlur: 10,
                    shadowOffsetX: 0 ,
                    shadowOffsetY: 0 ,
                    type: 'solid' , // (实线：'solid'，虚线：'dashed'，星罗棋布的：'dotted')
                    opacity: 1
                } 
            },
            axisTick:{
                show:true // 刻度
            },
            min: '0',
            max: '100'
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
