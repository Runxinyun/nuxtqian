import { defineStore } from 'pinia';
import { reactive, ref, h } from 'vue';
import NetworkConfiguration from './NetworkConfiguration-dialog-BQEGIVLw.mjs';

const confStore = defineStore("conf", () => {
  let topData = reactive({
    select: [
      {
        v0: null,
        Options: [
          {
            label: "\u51FA",
            value: "\u51FA"
          },
          {
            label: "\u5165",
            value: "\u5165"
          }
        ],
        placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u65B9\u5411"
      },
      {
        v0: null,
        Options: [
          {
            label: "\u5141\u8BB8",
            value: "\u5141\u8BB8"
          },
          {
            label: "\u62D2\u7EDD",
            value: "\u62D2\u7EDD"
          }
        ],
        placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u6388\u6743\u7B56\u7565"
      },
      {
        v0: null,
        Options: [
          {
            label: "\u5168\u90E8\u534F\u8BAE",
            value: "\u5168\u90E8\u534F\u8BAE"
          },
          {
            label: "TCP",
            value: "TCP"
          },
          {
            label: "UDP",
            value: "UDP"
          },
          {
            label: "ICMP",
            value: "ICMP"
          }
        ],
        placeholder: "\u8BF7\u9009\u62E9\u534F\u8BAE\u7C7B\u578B"
      }
    ],
    inputV: ""
  });
  const tableData = ref([]);
  let pageObj = reactive({
    currentPage: 1,
    pageSize: 100,
    total: 50
  });
  const addConfig = () => {
    (void 0).$messagebox({
      title: "\u6DFB\u52A0\u7B56\u7565",
      message: h(NetworkConfiguration),
      showCancelButton: true,
      confirmButtonText: "\u786E\u8BA4\u6DFB\u52A0",
      cancelButtonText: "\u53D6\u6D88",
      customClass: "message-box-custom-class",
      beforeClose: async (action, instance, done) => {
        if (action === "confirm") {
          console.log(instance.message.component.exposed.ruleFormRef);
          const rs = await new Promise((resolve, reject) => {
            instance.message.component.exposed.ruleFormRef.value.validate((valid, fields) => {
              var _a;
              if (valid) {
                resolve(true);
              } else {
                (_a = (void 0).$message) == null ? void 0 : _a.error("\u8BF7\u68C0\u67E5\u8868\u5355\u662F\u5426\u586B\u5199\u6B63\u786E");
                resolve(false);
              }
            });
          });
          if (rs) {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const a = new Promise((resolve, reject) => {
              setTimeout(() => {
                resolve("success");
              }, 5e3);
            });
            await a;
            instance.confirmButtonLoading = false;
            done();
          }
        } else {
          done();
        }
      }
    });
  };
  return { pageObj, topData, tableData, addConfig };
});

export { confStore as c };
//# sourceMappingURL=index-DyRJRIs-.mjs.map
