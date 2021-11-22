<template>
   <div id="piechart" style="width: 100%;height: 100%;"></div>
</template>

<script>
  export default {
    name: "drawgauge", 
    data() {
      return {
          newData:''
      }
    },
    mounted(){
     
    },
    methods: {
        drawPie(obj){ 
            console.log('饼图',obj)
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
            color: [new that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
                offset: 0,
                color: '#FAD961'
            },
            {
                offset: 0.9,
                color: '#F76B1C'
            }]),new that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
                offset: 0,
                color: '#34C39C'
            },
            {
                offset: 0.9,
                color: '#1B8FA6'
            }]),new that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
                offset: 0,
                color: '#366FFF'
            },
            {
                offset: 0.9,
                color: '#1B2BC9'
            }]),new that.$echarts.graphic.LinearGradient(1, 1, 0, 0, [{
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
                data:  obj.dataList
            }]
        });
    },
            
    } 
  }
</script>
