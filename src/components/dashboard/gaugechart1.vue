<template>
    <div class="drawgauge" ref="drawgauge"  style="width:100%;height:100%;"></div>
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
        this.$nextTick(_=>{
            this.drawgauge()
        });
    },
    methods: {
        drawgauge:function(){
            var that = this;
            let myChart = that.$echarts.init(this.$refs.drawgauge)
            const colorTemplate = [
                [0.125, '#99B0F5'], [0.25, '#99B0F5'], [0.375, '#99B0F5'],
                [0.50, '#99B0F5'], [0.625, '#99B0F5'], [0.75, '#99B0F5'],[0.875, '#99B0F5'], [1, '#99B0F5']
            ]
            // 真正的数据
            const realData = 50
            // 指针要指向的假数据
            let fakeData = null
            // 拥挤度对假数据区分
            const arr = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100]
            // 假数据分段，用于判断当前的指针指向那个区域
            const fakeDataScope = [6, 18.5, 30.5, 45, 56, 70, 80.5, 100]
            // 大于最大数值的数，指向最后一个
            if (realData > arr[arr.length - 1]) {
                fakeData = 95
            }
        // 小于最小数值的数，指向第一个
            if (realData <= arr[0]) {
                fakeData = 8
            }
        // 除了最大和最小的数之外
            for (let i = 0; i < arr.length; i++) {
                if (realData > arr[i] && realData <= arr[i + 1]) {
                fakeData = fakeDataScope[i]
                console.log(colorTemplate[i][1])
                colorTemplate[i][1] = '#194DE7'
                }
            }
        let option = {
        series: [
            {
            type: "gauge",
            radius: "98%", // 位置
            center: ["50%", "70%"],
            min: 0,
            max: 100,
            startAngle: 200,
            endAngle: -20,
            axisLine: {
                show: true,
                lineStyle: {
                // 轴线样式
                width: 4, // 宽度
                color: [
                    [1, "RGBA(112, 144, 241, 1)"]
                ] // 颜色
                }
            },
            axisTick: {
                // 刻度
                show: false
            },
            splitLine: {
                // 分割线
                show: false
            },
            axisLabel: {
                // 刻度标签
                show: false
            },
            pointer: {
                // 仪表盘指针
                show: false
            },
            detail: {
                // 仪表盘详情
                show: false
            }
            },
            { // 绘制的仪表盘
            type: 'gauge',
            radius: "90%", // 位置
            center: ["50%", "70%"],
            detail: {
            formatter: `10`,
            offsetCenter: [0, '52%'],
            fontSize: 30, 
            color:'#194DE7'
            },
            splitNumber: 8,
            min: 0,
            max: 100,
            startAngle: 200,
            endAngle: -20,
            data: [fakeData],
            axisLine: {
            show: true,
            lineStyle: {
                color: colorTemplate,
                width: 11
            }
            },
            splitLine: {
            show: true,
            distance: -11,
            length: 11,
            lineStyle: {
                color: '#fff',
                width: 2
            }
            },
            axisTick: { show: false },			// 刻度(线)样式。
            axisLabel: { show: false },
            pointer: {
            show: true,
            width: 2,
            length: '80%',
            itemStyle: {
                color: '#417505'
            }
            }
        },

        ]
        };
        myChart.setOption(option)
    }  
            
    } 
  }
</script>
