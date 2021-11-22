<template>
  <div
    class="drawgauge"
    ref="drawgauge"
    style="width: 100%; height: 100%"
  ></div>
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
    data1: {
      handler: function (newVal) {
        console.log(newVal, 21122112);
        if (newVal) {
          this.$nextTick((_) => {
            this.drawgauge();
          });
        }
      },
      deep: true,
      immediate: true,
    },
  },
  props: {
    data1: {
      type: Object,
      default: {},
    },
    index: {
      type: Number,
      default: 0,
    },
  },
  methods: {
    drawgauge: function () {
      var that = this;
      let myChart = that.$echarts.init(this.$refs.drawgauge);
      let option = {
        series: [
          {
            type: "gauge",
            axisLine: {
              lineStyle: {
                width: 15,
                color: [
                  [0.59, that.data1.color[0]],
                  [0.69, that.data1.color[1]],
                  [0.79, that.data1.color[2]],
                  [1, that.data1.color[3]],
                ],
              },
            },
            pointer: {
              length: "50%",
              width: 4,
              itemStyle: {
                color: that.data1.fontColor,
                
              },
            },
            axisTick: {
              // 小刻度线
              distance: -30,
              length: 8,
              lineStyle: {
                color: that.data1.keDuColor,
                width: 0,
              },
            },
            splitLine: {
              // 大刻度线
              distance: -30,
              length: -20,
              lineStyle: {
                color: that.data1.keDuColor,
                width: 0,
              },
            },
            axisLabel: {
              color: that.data1.keDuColor,
              distance: 70,
              fontSize: 14,
            },
            detail: {
              valueAnimation: true,
              formatter: "{value}",
              color: that.data1.fontColor,
              fontSize: 20,
            },
            data: [that.data1.num[that.index]],
          },
        ],
      };
      myChart.setOption(option);
    },
  },
};
</script>
