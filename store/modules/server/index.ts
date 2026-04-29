import { defineStore } from 'pinia';
import changePwd from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws.vue';
import reinstallServer from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server.vue';
import renewalDialog from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog.vue';
import updateCofDialog from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog.vue';
import TransferDialog from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog.vue';
import { upCpuStore } from '../update/cpu';

export const serverStore = defineStore('server', () => {
  const { myPush } = useLocaleRouter();

  // 云服务器详情
  let serverDetail: any = ref(null);
  // 控制刷新组件
  let cKey = ref(0);
  const { t } = useI18n();

  // 获取云服务器详情
  const getServerDetail = async (id: string) => {
    const { data: res } = await useApiFetch('/cloud/server/detail', { params: { id } });
    if (res.code === 200) {
      serverDetail.value = res.data;
      console.log(serverDetail.value, 'HHHHHHHHHHH');
    }
  };

  // 服务器开机
  const startServerH = async (id: string) => {
    const { data: res } = await useApiFetch('/cloud/server/start', { method: 'post', body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      window.$message.success(res.msg);
    }
  };
  // 服务器关机
  const stopServerH = async (id: string) => {
    const { data: res } = await useApiFetch('/cloud/server/stop', { method: 'post', body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      window.$message.success(res.msg);
    }
  };

  // 服务器重启
  const restartServerH = async (id: string) => {
    const { data: res } = await await useApiFetch('/cloud/server/restart', { method: 'post', body: { id } });
    if (res.code === 200) {
      window.$message.success(res.msg);
      getServerDetail(id);
    }
  };
  //断开电源
  const powerOffServerH = async (id: string) => {
    const { data: res } = await await useApiFetch('/cloud/server/power', { method: 'post', body: { id } });
    if (res.code === 200) {
      window.$message.success(res.msg);
      getServerDetail(id);
    }
  };
  // 获取vnc链接
  const getVncH = async (id: string) => {
    const { data: res } = await await useApiFetch('/cloud/server/vnc', { method: 'post', body: { id } });
    if (res.code === 200) {
      const { openExternalLink } = useExternalLink();
      openExternalLink(res.data.url);
    }
  };

  /**
   * @description 同步云服务器状态
   * @param id
   */
  const syncServerStatusH = async (id: string) => {
    const { data: res } = await useApiFetch('/cloud/server/sync', { method: 'post', body: { id } });
    if (res.code === 200) {
      window.$message.success(res.msg);
      getServerDetail(id);
    }
  };

  // 重设密码
  const resetPasswordH = async (id: string) => {
    let systemDialogRef: any = ref(null);

    window.$messagebox({
      title: '重设密码',
      message: h(changePwd, {
        ref: systemDialogRef.value,
      }),
      confirmButtonText: '下一步',
      cancelButtonText: '取消',
      showCancelButton: true,
      customClass: 'systemDialog0',
      beforeClose: async (action, instance: any, done) => {
        if (action === 'confirm') {
          if (instance.message.component.exposed.isLastStep0.value) {
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
              if (valid) {
                // 进行最后一步
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = 'Loading...';

                const { data: res } = await useApiFetch('/cloud/server/updatePassword', {
                  method: 'post',
                  body: {
                    id,
                    osPassword: instance.message.component.exposed.ruleForm.inputValue1,
                  },
                });
                if (res.code === 200) {
                  window.$message.success(res.msg);
                  getServerDetail(id);
                }

                instance.confirmButtonLoading = false;
                done();
                instance.message.component.exposed.isLastStep0.value = false;
                getServerDetail(id);
              } else {
                window.$message.error('格式不合法，请检查');
              }
            });
          } else {
            instance.message.component.exposed.isLastStep0.value = true;
            instance.confirmButtonText = '确认重设密码';
          }
        } else {
          done();
          instance.message.component.exposed.isLastStep0.value = false;
        }
      },
    });
  };

  // 重装系统
  const reinstallSystemH = async (id: string, appContext: any) => {
    let systemDialogRef: any = ref(null);
    if (!serverDetail.value || String(serverDetail.value?.id) !== String(id)) {
      await getServerDetail(id);
    }
    const currentServerDetail = serverDetail.value;
    const controlVersion =
      currentServerDetail?.controlledVersion ??
      currentServerDetail?.controlVersion ??
      currentServerDetail?.controlPanelVersion ??
      currentServerDetail?.managedVersion;
    const showRemoteReinstallFields = Number(controlVersion) === 2;

    window.$messagebox(
      {
        title: '重装系统',
        message: h(reinstallServer, {
          ref: systemDialogRef.value,
          serverIp: currentServerDetail?.publicIp || currentServerDetail?.ip || '',
          remotePort: currentServerDetail?.port,
          showRemoteReinstallFields,
        }),
        confirmButtonText: '下一步',
        cancelButtonText: '取消',
        showCancelButton: true,
        customClass: 'systemDialog0',
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            if (instance.message.component.exposed.isLastStep.value) {
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
                if (valid) {
                  const ruleForm = instance.message.component.exposed.ruleForm;
                  const remotePort = Number(ruleForm.remotePort);
                  // 进行最后一步
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = 'Loading...';

                  const { data: res } = await useApiFetch('/cloud/server/reinstall', {
                    method: 'post',
                    body: {
                      id,
                      hostName: serverDetail.value?.hostName,
                      osClassId: ruleForm.optionObj.optionV1,

                      osVersionId: ruleForm.optionObj.optionV2,

                      osName: ruleForm.optionObj.option2.filter(
                        (item: any) => item.value === ruleForm.optionObj.optionV2
                      )[0].label,
                      osPassword: ruleForm.inputValue,
                      ...(showRemoteReinstallFields
                        ? {
                            remotePort: Number.isInteger(remotePort) ? remotePort : undefined,
                            formatDataDisk: ruleForm.formatDataDisk,
                          }
                        : {}),
                    },
                  });

                  if (res.code === 200) {
                    window.$message.success('重装系统成功');
                    getServerDetail(id);
                    instance.confirmButtonLoading = false;
                    done();
                    instance.message.component.exposed.isLastStep.value = false;
                    instance.confirmButtonText = '确认重装系统';
                  } else {
                    instance.confirmButtonLoading = false;
                    instance.confirmButtonText = '确认重装系统';
                  }
                } else {
                  window.$message.error('格式不合法，请检查');
                }
              });
            } else {
              instance.message.component.exposed.isLastStep.value = true;
              instance.confirmButtonText = '确认重装系统';
            }
          } else {
            done();
            instance.message.component.exposed.isLastStep.value = false;
          }
        },
      },
      appContext
    );
  };

  // 续费
  const renewServerH = async (id: string, appContext: any) => {
    window.$messagebox(
      {
        title: '云服务器续费',

        message: h(renewalDialog),
        confirmButtonText: '确认续费',
        cancelButtonText: '取消',
        showCancelButton: true,
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
              if (valid) {
                // 进行最后一步
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = 'Loading...';

                const { data: res } = await useApiFetch('/order/renew', {
                  method: 'post',
                  body: {
                    duration: instance.message.component.exposed.formData.optionV1,
                    payType: '2',
                    serverId: instance.message.component.exposed.serverId,
                    orderCoupon: instance.message.component.exposed.formData.orderCoupon,
                    couponCode: instance.message.component.exposed.formData.couponCode,
                  },
                });

                if (res.code === 200) {
                  done();

                  window.$message.success('请及时支付！');

                  myPush(`/console/orderDetail?id=${res.data.orderNo}`);
                } else {
                  instance.confirmButtonLoading = false;
                  instance.confirmButtonText = '确认续费';
                }
              } else {
                window.$message.error('格式不合法，请检查');
              }
            });
          } else {
            done();
          }
        },
      },
      appContext
    );
  };

  // 升级
  const upgradeServerH = async (id: string, appContext: any) => {
    window.$messagebox(
      {
        title: '请选择升级选项',

        message: h(updateCofDialog),
        confirmButtonText: '下一步',
        cancelButtonText: '取消',
        showCancelButton: true,
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            if (instance.message.component.exposed.isLastStep.value) {
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
                if (valid) {
                  // 进行最后一步
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = 'Loading...';
                  const { data: res } = await instance.message.component.exposed.handlerConfirm();
                  if (res.code === 200) {
                    done();

                    window.$message.success('请及时支付！');
                    console.log(res, '请及时支付！');
                    myPush(`/console/orderDetail?id=${res.data.orderNo}`);
                  }
                  instance.confirmButtonLoading = false;
                  done();
                  instance.message.component.exposed.isLastStep.value = false;
                } else {
                  window.$message.error('格式不合法，请检查');
                }
              });
            } else {
              upCpuStore().ruleForm.reducePrice = 0;
              instance.message.component.exposed.isLastStep.value = true;
              instance.confirmButtonText = '确认升级';
              instance.cancelButtonText = '上一步';
            }
          } else {
            if (instance.message.component.exposed.isLastStep.value) {
              instance.message.component.exposed.isLastStep.value = false;
              instance.confirmButtonText = '下一步';
              instance.cancelButtonText = '取消';
            } else {
              done();
              instance.message.component.exposed.isLastStep.value = false;
            }
          }
        },
      },
      appContext
    );
  };

  // 过户
  const plusTransferH = async (id: string, appContext: any) => {
    window.$messagebox(
      {
        title: '您确定要执行 PUSH过户 操作吗？',
        message: h(TransferDialog),
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        showCancelButton: true,
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
              if (valid) {
                // 进行最后一步
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = 'Loading...';
                const { encryptMessage } = useSM2Encrypt();

                const { data: res } = await useApiFetch('/cloud/server/plus', {
                  method: 'post',
                  body: {
                    hostName: serverDetail.value?.hostName,
                    targetMemberNo: instance.message.component.exposed.form.memberId,
                    payAmount: instance.message.component.exposed.form.amount,
                    memberPassword: encryptMessage(instance.message.component.exposed.form.pwd),
                  },
                });
                if (res.code === 200) {
                  window.$message.success(res.msg);
                  done();
                } else {
                  instance.confirmButtonLoading = false;
                  instance.confirmButtonText = '确认';
                  return false;
                }
              } else {
                window.$message.error('格式不合法，请检查');
              }
            });
          } else {
            done();
            instance.message.component.exposed.isLastStep.value = false;
          }
        },
      },
      appContext
    );
  };

  // 根据按钮进行不同云服务器操作
  const btnClick = async (str: any, id: any, appContext: any) => {
    let op = String(str ?? '').trim().normalize('NFKC');
    if (op === 'Plus过户') op = 'PUSH过户';

    // 弹出框信息
    let t = '';
    // 弹出框处理函数
    let positiveHandle: any;

    // 定义需要特殊处理的弹窗操作集合
    const specialCases = new Set([
      '您确定要执行 重装系统 操作吗？',
      '开发中...',
      '您确定要执行 升级 操作吗？',
      '您确定要执行 重设密码 操作吗？',
      '您确定要执行 续费 操作吗？',
      '您确定要执行 PUSH过户 操作吗？',
    ]);

    switch (op) {
      case '开机':
        t = '您确定要执行 开机 操作吗？';
        positiveHandle = async () => {
          await startServerH(id);
        };
        break;

      case '关机':
        t = '您确定要执行 关机 操作吗？';
        positiveHandle = async () => {
          await stopServerH(id);
        };
        break;

      case '重启':
        t = '您确定要执行 重启 操作吗？';
        positiveHandle = async () => {
          await restartServerH(id);
        };
        break;

      case '重设密码':
        await resetPasswordH(id);
        break;

      case 'VNC连接':
        t = '您确定要执行 VNC连接 操作吗？';
        positiveHandle = async () => {
          await getVncH(id);
        };
        break;

      case '重装系统':
        t = '您确定要执行 重装系统 操作吗？';
        await reinstallSystemH(id, appContext);

        break;

      case '断开电源':
        t = '您确定要执行 断开电源 操作吗？';
        positiveHandle = async () => {
          await powerOffServerH(id);
        };
        break;

      case '同步':
        t = '您确定要执行 同步 操作吗？';
        positiveHandle = async () => {
          await syncServerStatusH(id);
        };
        break;

      case '续费':
        t = '您确定要执行 续费 操作吗？';
        await renewServerH(id, appContext);
        break;

      case '升级':
        t = '您确定要执行 升级 操作吗？';
        await upgradeServerH(id, appContext);
        break;

      case 'PUSH过户':
        t = '您确定要执行 PUSH过户 操作吗？';
        await plusTransferH(id, appContext);

        break;

      default:
        t = '开发中...';
        window.$message.warning('此功能还在开发中');
        break;
    }

    // 统一处理简单弹窗
    if (t && !specialCases.has(t)) {
      return new Promise((resolve, reject) => {
        window.$messagebox.confirm(t, '提示', {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning',
          customClass: 'systemDialog1',
          beforeClose: async (action, instance, done) => {
            if (action === 'confirm') {
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = 'Loading...';
              try {
                await positiveHandle(); // 假设 positiveHandle 是一个异步函数
                instance.confirmButtonLoading = false;
                done(); // 关闭对话框
                resolve(true); // 确认成功，返回 true
              } catch (error) {
                instance.confirmButtonLoading = false;
                reject(error); // 如果 positiveHandle 出错，返回错误
              }
            } else {
              done(); // 取消时关闭对话框
              resolve(false); // 取消时返回 false
            }
          },
        });
      });
    }
  };
  return { getServerDetail, serverDetail, btnClick, cKey };
});
