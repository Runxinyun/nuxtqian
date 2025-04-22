import { defineStore } from 'pinia';
import { reactive, h, ref } from 'vue';
import NetworkConfiguration from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog.vue';

export const confStore = defineStore('conf', () => {
  // 顶部数据
  let topData = reactive({
    select: [
      {
        v0: null as any,
        Options: [
          {
            label: '出',
            value: '出',
          },
          {
            label: '入',
            value: '入',
          },
        ],
        placeholder: '请选择规则方向',
      },
      {
        v0: null,
        Options: [
          {
            label: '允许',
            value: '允许',
          },
          {
            label: '拒绝',
            value: '拒绝',
          },
        ],
        placeholder: '请选择规则授权策略',
      },
      {
        v0: null,
        Options: [
          {
            label: '全部协议',
            value: '全部协议',
          },
          {
            label: 'TCP',
            value: 'TCP',
          },
          {
            label: 'UDP',
            value: 'UDP',
          },
          {
            label: 'ICMP',
            value: 'ICMP',
          },
        ],
        placeholder: '请选择协议类型',
      },
    ],
    inputV: '',
  });
  // 表格数据
  const tableData: any = ref([]);
  // 分页数据
  let pageObj = reactive({
    currentPage: 1,
    pageSize: 100,
    total: 50,
  });

  const addConfig = () => {
    window.$messagebox({
      title: '添加策略',
      message: h(NetworkConfiguration),
      showCancelButton: true,
      confirmButtonText: '确认添加',
      cancelButtonText: '取消',
      customClass: 'message-box-custom-class',
      beforeClose: async (action, instance: any, done) => {
        if (action === 'confirm') {
          console.log(instance.message.component.exposed.ruleFormRef);

          const rs = await new Promise((resolve, reject) => {
            instance.message.component.exposed.ruleFormRef.value.validate((valid: any, fields: any) => {
              if (valid) {
                resolve(true);
              } else {
                window.$message?.error('请检查表单是否填写正确');
                resolve(false);
              }
            });
          });
          if (rs) {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = 'Loading...';

            // 模拟异步
            const a = new Promise((resolve, reject) => {
              setTimeout(() => {
                resolve('success');
              }, 5000);
            });
            await a;
            instance.confirmButtonLoading = false;
            done();
          }
        } else {
          done();
        }
      },
    });
  };
  return { pageObj, topData, tableData, addConfig };
});
