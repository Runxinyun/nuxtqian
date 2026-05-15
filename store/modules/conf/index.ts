import { defineStore } from 'pinia';
import { reactive, h, ref } from 'vue';
import NetworkConfiguration from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog.vue';

export const confStore = defineStore('conf', () => {
  const normalizeDirectionLabel = (value: any) => {
    if (value === 1 || value === '1' || value === '入' || value === '流入' || String(value).toLowerCase() === 'in') return '入';
    if (value === 2 || value === '2' || value === '出' || value === '流出' || String(value).toLowerCase() === 'out') return '出';
    return value ?? null;
  };

  const normalizeActionLabel = (value: any) => {
    if (value === 1 || value === '1' || value === '允许' || value === '允许通过') return '允许';
    if (value === 2 || value === '2' || value === '拒绝' || value === '拒绝通过') return '拒绝';
    return value ?? null;
  };

  const normalizeProtocolLabel = (value: any) => {
    const protocol = String(value ?? '').toLowerCase();
    if (protocol === 'tcp') return 'TCP';
    if (protocol === 'udp') return 'UDP';
    if (protocol === 'icmp') return 'ICMP';
    if (protocol === 'any' || protocol === 'all' || value === '全部' || value === '全部协议') return '全部协议';
    return value ?? null;
  };

  const toDirectionValue = (value: any) => (normalizeDirectionLabel(value) === '入' ? '1' : '2');
  const toActionValue = (value: any) => (normalizeActionLabel(value) === '允许' ? 1 : 2);
  const toProtocolValue = (value: any) => {
    const label = normalizeProtocolLabel(value);
    if (label === '全部协议') return 'Any';
    return String(label || '').toLowerCase();
  };

  const validateRuleForm = async (instance: any) => {
    return await new Promise((resolve) => {
      instance.message.component.exposed.ruleFormRef.value.validate((valid: any) => {
        if (valid) {
          resolve(true);
        } else {
          window.$message?.error('请检查表单是否填写正确');
          resolve(false);
        }
      });
    });
  };

  const getFormInitialData = (row: any) => ({
    v0: normalizeDirectionLabel(row.direction ?? row.v1),
    v1: normalizeActionLabel(row.action ?? row.v2),
    v2: normalizeProtocolLabel(row.protocol ?? row.v0),
    v3: row.port ?? row.v3 ?? null,
    v4: row.ip ?? row.v4 ?? '',
  });

  const buildStrategyPayload = (ruleForm: any, row: any, serverId: any) => ({
    id: row.id ?? row.strategyId ?? row.v6 ?? '',
    serverId: String(row.serverId ?? serverId ?? ''),
    action: toActionValue(ruleForm.v1),
    direction: toDirectionValue(ruleForm.v0),
    ip: ruleForm.v4,
    port: Number(ruleForm.v3),
    protocol: toProtocolValue(ruleForm.v2),
  });

  const buildStrategyAddPayload = (ruleForm: any, serverId: any) => {
    const payload = buildStrategyPayload(ruleForm, {}, serverId);
    delete payload.id;
    return payload;
  };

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

  const addConfig = (serverId?: any) => {
    window.$messagebox({
      title: '添加策略',
      message: h(NetworkConfiguration),
      showCancelButton: true,
      confirmButtonText: '确认添加',
      cancelButtonText: '取消',
      customClass: 'message-box-custom-class',
      beforeClose: async (action, instance: any, done) => {
        if (action !== 'confirm') {
          done();
          return;
        }

        const valid = await validateRuleForm(instance);
        if (!valid) return;

        try {
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = '提交中...';

          const ruleForm = instance.message.component.exposed.ruleForm;
          const payload = buildStrategyAddPayload(ruleForm, serverId);
          if (!payload.serverId) {
            window.$message?.error('缺少云服务器ID，无法添加防火墙策略');
            return;
          }

          const { data } = await useApiFetch('/server/strategy/add', {
            method: 'post',
            body: payload,
          });
          const res = data as any;

          if (res.code === 200) {
            tableData.value.unshift({
              ...(res.data || {}),
              v0: ruleForm.v2,
              v1: ruleForm.v0,
              v2: ruleForm.v1,
              v3: payload.port,
              v4: payload.ip,
              protocol: payload.protocol,
              direction: payload.direction,
              action: payload.action,
              port: payload.port,
              ip: payload.ip,
              serverId: payload.serverId,
            });
            pageObj.total += 1;
            window.$message?.success('添加防火墙策略成功');
            done();
          } else {
            window.$message?.error(res.msg || res.message || '添加防火墙策略失败');
          }
        } catch (error) {
          window.$message?.error('添加防火墙策略失败，请稍后重试');
        } finally {
          instance.confirmButtonLoading = false;
          instance.confirmButtonText = '确认添加';
        }
      },
    });
  };

  const editConfig = (row: any, serverId?: any) => {
    window.$messagebox({
      title: '编辑策略',
      message: h(NetworkConfiguration, {
        initialData: getFormInitialData(row),
      }),
      showCancelButton: true,
      confirmButtonText: '确认修改',
      cancelButtonText: '取消',
      customClass: 'message-box-custom-class',
      beforeClose: async (action, instance: any, done) => {
        if (action !== 'confirm') {
          done();
          return;
        }

        const valid = await validateRuleForm(instance);
        if (!valid) return;

        try {
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = '提交中...';

          const ruleForm = instance.message.component.exposed.ruleForm;
          const payload = buildStrategyPayload(ruleForm, row, serverId);
          const { data } = await useApiFetch('/server/strategy/edit', {
            method: 'post',
            body: payload,
          });
          const res = data as any;

          if (res.code === 200) {
            Object.assign(row, {
              ...row,
              v0: ruleForm.v2,
              v1: ruleForm.v0,
              v2: ruleForm.v1,
              v3: payload.port,
              v4: payload.ip,
              protocol: payload.protocol,
              direction: payload.direction,
              action: payload.action,
              port: payload.port,
              ip: payload.ip,
            });
            window.$message?.success('编辑防火墙策略成功');
            done();
          } else {
            window.$message?.error(res.msg || res.message || '编辑防火墙策略失败');
          }
        } catch (error) {
          window.$message?.error('编辑防火墙策略失败，请稍后重试');
        } finally {
          instance.confirmButtonLoading = false;
          instance.confirmButtonText = '确认修改';
        }
      },
    });
  };

  return { pageObj, topData, tableData, addConfig, editConfig };
});
