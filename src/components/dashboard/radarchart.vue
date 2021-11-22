<template>
 <div class="radarChart" id="radarChart"  style="width:100%;height:100%;"></div>
</template>

<script>
  export default {
    name: "radarChart", 
    data() {
      return {
          newData:'',
          lineStyleColor:''

      }
    },
    methods: {
        init(obj){
            if(obj.type && obj.type == '360'){
                this.lineStyleColor = '#C9D7FF'
            }else{
                this.lineStyleColor = '#508FFF'
            }
            this.newData = obj;
            this.drawRadar();
        },
        drawRadar(){ 
            const dataname = this.newData.name;
            const value1 = this.newData.value;
            const num = this.newData.num;

            var indicator = [];
            for (var i = 0; i < dataname.length; i++) {
                indicator.push({
                    name: dataname[i],
                    max: 110,
                });
            }
            var that = this;
            let myChart = this.$echarts.init(document.getElementById('radarChart'))
            
            // 绘制图表
            myChart.setOption({
                title: {
                    text: [`{span|${num}}`].join(''),
                    bottom: 'center',
                    left: 'center',
                    textStyle: {
                        rich: {
                            span: {
                                fontSize: 28,
                                color: that.newData.richColor,  // 中间字
                            },
                        },
                    },
                },
                radar: {
                    center: ['50%', '50%'],
                    radius: '50%',
                    splitArea: {
                        areaStyle: {
                            color: [that.newData.areaStyleColor].reverse(), // 外层底色
                        },
                    },
                    axisLine: {
                        show: true,
                        lineStyle: {
                            // color: '#fff',
                            color: that.lineStyleColor, // 网状线颜色
                        },
                    },
                    splitLine: {
                        show: false,
                        lineStyle: {
                            color: '#ccc',
                        },
                    },
                    name: {
                        show: true, // 是否显示工艺等文字
                        formatter: function (name) {
                            const i = dataname.indexOf(name);
                            return `{name|${name}}`;
                            // return `{name1|${value1[i]}}\n{name3|${name}}`;
                        },

                        lineHeight: 20,
                        rich: {
                            name: {
                                color: that.newData.richNameColor, // 边上字
                                fontSize: 14,
                                align: 'center',
                            },
                            // name2: {
                            //     color: '#DFB48F',
                            //     align: 'center',
                            // },
                            // name3: {
                            //     color: '#606266',
                            //     align: 'center',
                            // },
                        },
                    },
                    indicator: indicator,
                },

                series: [
                    {
                        name: '信用分',
                        type: 'radar',
                        symbol: 'none',
                        areaStyle: { normal: { color: that.newData.series } }, // 内区域颜色
                        lineStyle: { width: 0 },
                        data: [value1],
                    },
                ],
            });
            }
            
    } 
  }
</script>
