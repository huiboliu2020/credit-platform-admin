<template>
    <div class="ringchart"  style="width:100%;height:100%;"></div>
</template>

<script>
  export default {
    name: "drawgauge", 
    data() {
      return {
          newData:''
      }
    },
    watch: {
        data: {
            handler: function (newVal) {
            console.log(newVal,44444444444);
                if (newVal) {
                this.$nextTick(_=>{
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
    created(){
        var that = this;
        this.$nextTick(()=>{
        that.drawLine()
        });
    },
    mounted: function () {
    },
    methods: {
        
        drawLine(){  
        var that = this;
        let myChart = that.$echarts.init(this.$el)
        let option = {
            title: {
                text: that.data.pingJi,
                // subtext: '完成部门占比',
                x: 'center',
                y: 'center',
                textStyle: {
                    color: "#2D2D2D",
                    fontSize: 30,
                    fontWeight: 'normal'
                },
                subtextStyle: {
                    color: "rgba(255,255,255,.45)",
                    fontSize: 14,
                    fontWeight: 'normal'
                }
            },
            calculable: true,
            series: [ 
                {
                    name: '',
                    type: 'pie',
                    radius:[110, 120],
                    center: ['50%', '50%'],
                    data: [{
                            value:that.data.num2,
                            name: '',
                            itemStyle: {
                                color: that.$echarts.graphic.LinearGradient(0, 1, 0, 0, [{
                                    offset: 0,
                                    color: '#348fe6'
                                }, {
                                    offset: 1,
                                    color: '#4A71FF'
                                }])
                                
                            },
                            label: {
                                show:false,
                                position: 'inner',
                                
                            }
                        },
                        {
                            value: that.data.num1,
                            name: 'rose2',
                            itemStyle: {
                                color: "transparent"
                            }
                        }
                    ]
                },
                {
                    name: '',
                    type: 'pie',
                    radius:  [100, 130],
                    center: ['50%', '50%'],
                    data: [{
                            value: that.data.num1,
                            name: '',
                            itemStyle: {
                                color: "transparent"
                            }
                        },
                        {
                            value: that.data.num2,
                            name: 'rose2',
                            itemStyle: { 
                                color: that.$echarts.graphic.LinearGradient(0, 1, 0, 0, [{
                                    offset: 0,
                                    color: that.data.color[0]
                                }, {
                                    offset: 1,
                                    color: that.data.color[1]
                                }])
                            },
                            label: {
                                show:false,
                                position: 'inner',
                                    
                            }
                        }
                    ]
                }
            ]
        };
        myChart.setOption(option)
        } 
    },
  }
</script>
