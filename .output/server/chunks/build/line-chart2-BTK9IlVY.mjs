import { defineComponent, watch, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
import { u as useEcharts } from './echarts-BlRH56C6.mjs';
import './index-Bp0dWy3m.mjs';
import './index-BX8I2q4p.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "LineChart"
  },
  __name: "line-chart2",
  __ssrInlineRender: true,
  props: {
    timeArr: {
      type: Array,
      default: () => []
    },
    BytesSentPersecArr: {
      type: Array,
      default: () => []
    },
    BytesReceivedPersecArr: {
      type: Array,
      default: () => []
    }
  },
  setup(__props) {
    const props = __props;
    const { domRef, updateOptions } = useEcharts(() => ({
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          label: {
            backgroundColor: "#6a7985"
          }
        },
        formatter: (params) => {
          let tooltipContent = `${params[0].axisValue}<br/>`;
          params.forEach((item) => {
            tooltipContent += `${item.marker} ${item.seriesName}: ${item.data} KB/s<br/>`;
          });
          return tooltipContent;
        }
      },
      legend: {
        data: ["\u4E0A\u884C", "\u4E0B\u884C"]
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: []
      },
      yAxis: {
        type: "value"
      },
      series: [
        {
          color: "#8e9dff",
          name: "\u4E0A\u884C",
          type: "line",
          smooth: true,
          stack: "Total",
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0.25,
                  color: "#8e9dff"
                },
                {
                  offset: 1,
                  color: "#fff"
                }
              ]
            }
          },
          emphasis: {
            focus: "series"
          },
          data: []
        },
        {
          color: "#26deca",
          name: "\u4E0B\u884C",
          type: "line",
          smooth: true,
          stack: "Total",
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0.25,
                  color: "#26deca"
                },
                {
                  offset: 1,
                  color: "#fff"
                }
              ]
            }
          },
          emphasis: {
            focus: "series"
          },
          data: []
        }
      ]
    }));
    async function mockData() {
      await new Promise((resolve) => {
        setTimeout(resolve, 1e3);
      });
      updateOptions((opts) => {
        opts.xAxis.data = props.timeArr;
        opts.series[0].data = props.BytesSentPersecArr;
        opts.series[1].data = props.BytesReceivedPersecArr;
        return opts;
      });
    }
    async function init() {
      mockData();
    }
    watch(
      () => props.timeArr,
      () => {
        init();
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "domRef",
        ref: domRef,
        class: "h-[360px] overflow-hidden"
      }, _attrs))}></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=line-chart2-BTK9IlVY.mjs.map
