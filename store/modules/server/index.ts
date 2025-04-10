import { defineStore } from 'pinia';
import changePwd from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws.vue';
import reinstallServer from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server.vue';
import renewalDialog from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog.vue';
import updateCofDialog from '@/pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog.vue';
import { upCpuStore } from '../update/cpu';
export const serverStore = defineStore('server', () => {
  // 云服务器详情
  let serverDetail: any = ref(null);
  // 控制刷新组件
  let cKey = ref(0);
  const { t } = useI18n();

  // 获取云服务器详情
  const getServerDetail = async (id: string) => {
    const { data: res } = await useApiFetch('/member/cloud/server/detail', { params: { id } });
    if (res.code === 200) {
      console.log(res, '云服务器详情');
      serverDetail.value = res.data;
    }
  };

  // 服务器开机
  const startServerH = async (id: string) => {
    const { data: res } = await useApiFetch('/member/cloud/server/start', { method: 'post', body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      window.$message.success(res.msg);
    }
  };
  // 服务器关机
  const stopServerH = async (id: string) => {
    const { data: res } = await useApiFetch('/member/cloud/server/stop', { method: 'post', body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      window.$message.success(res.msg);
    }
  };

  // 服务器重启
  const restartServerH = async (id: string) => {
    const { data: res } = await await useApiFetch('/member/cloud/server/restart', { method: 'post', body: { id } });
    if (res.code === 200) {
      console.log(res, '///');
      window.$message.success(res.msg);
      getServerDetail(id);
    }
  };
  //断开电源
  const powerOffServerH = async (id: string) => {
    const { data: res } = await await useApiFetch('/member/cloud/server/power', { method: 'post', body: { id } });
    if (res.code === 200) {
      console.log(res, '///');
      window.$message.success(res.msg);
      getServerDetail(id);
    }
  };
  // 获取vnc链接
  const getVncH = async (id: string) => {
    const { data: res } = await await useApiFetch('/member/cloud/server/vnc', { method: 'post', body: { id } });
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
    const { data: res } = await useApiFetch('/member/cloud/server/sync', { method: 'post', body: { id } });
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
            console.log(instance.message.component.exposed);
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
              if (valid) {
                // 进行最后一步
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = 'Loading...';

                const { data: res } = await useApiFetch('/member/cloud/server/updatePassword', {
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

    window.$messagebox(
      {
        title: '重装系统',
        message: h(reinstallServer, {
          ref: systemDialogRef.value,
        }),
        confirmButtonText: '下一步',
        cancelButtonText: '取消',
        showCancelButton: true,
        customClass: 'systemDialog0',
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            if (instance.message.component.exposed.isLastStep.value) {
              console.log(instance.message.component.exposed.ruleForm);
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
                if (valid) {
                  // 进行最后一步
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = 'Loading...';

                  const { data: res } = await useApiFetch('/member/cloud/server/reinstall', {
                    method: 'post',
                    body: {
                      id,
                      hostName: serverDetail.value?.hostName,
                      osClassId: instance.message.component.exposed.ruleForm.optionObj.optionV1,

                      osVersionId: instance.message.component.exposed.ruleForm.optionObj.optionV2,

                      osName: instance.message.component.exposed.ruleForm.optionObj.option2.filter(
                        (item: any) => item.value === instance.message.component.exposed.ruleForm.optionObj.optionV2
                      )[0].osName,
                      osPassword: instance.message.component.exposed.ruleForm.inputValue,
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

                const { data: res } = await useApiFetch('/member/order/renew', {
                  method: 'post',
                  body: {
                    months: instance.message.component.exposed.formData.optionV1,
                    payType: '2',
                    serverId: instance.message.component.exposed.serverId,
                  },
                });
                console.log(res, 'res22222');
                if (res.code === 200) {
                  // const { data: res3 } = await payOrder({
                  //   orderNo: res2.data.orderNo,
                  //   actionType: '2',
                  //   payType: '2',
                  // })

                  // if (res3.code === 200) {
                  //   console.log(res3, 'res3res3res3res3')
                  //   const { openExternalWindow } = useExternalWindow()
                  //   openExternalWindow(res3.data, `${APP.appTitle}-云服务器支付`)
                  //   instance.confirmButtonLoading = false
                  //   done()
                  // }
                  done();

                  window.$message.success('请及时支付！');

                  // router.push({
                  //   name: 'orderdetail',
                  //   query: {
                  //     orderNo: res2.data.orderNo,
                  //   },
                  // });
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
              console.log(instance.message.component.exposed.ruleForm);
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid: any, fields: any) => {
                if (valid) {
                  // 进行最后一步
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = 'Loading...';
                  const { data: res } = await instance.message.component.exposed.handlerConfirm();
                  if (res.code === 200) {
                    console.log(res, '<<<<<');

                    // const res2 = await payOrder({
                    //   orderNo: res.data.orderNo,
                    //   lineId: instance.message.component.exposed.lineId,
                    //   ...(upCpuStore().ruleForm.optionV1 ? { cpu: upCpuStore().ruleForm.optionV1 } : {}),
                    //   ...(upCpuStore().ruleForm.optionV2 ? { ram: upCpuStore().ruleForm.optionV2 } : {}),
                    //   ...(upCpuStore().ruleForm.optionV4 ? { bandwidth: upCpuStore().ruleForm.optionV4 } : {}),
                    //   ...(upCpuStore().ruleForm.optionV3 ? { harddisks: upCpuStore().ruleForm.optionV3 } : {}),
                    //   ...(upCpuStore().ruleForm.optionV5 ? { defense: upCpuStore().ruleForm.optionV5 } : {}),
                    //   productType: '1',
                    //   actionType: '3',
                    //   payType: '2',
                    //   serverId: instance.message.component.exposed.serverId,
                    // })
                    // const { openExternalWindow } = useExternalWindow()

                    // openExternalWindow(res2.data.data, `${APP.appTitle}-云服务器支付`)
                    // console.log(res2, 'AAAAAAAAAAAAAaa')
                    // window.$message.success('升级成功')

                    //  // 初始化线路
                    //  await upCpu.getLineDetail(
                    //   instance.message.component.exposed.lineId,
                    //   this.baseObj.cpu,
                    //   this.baseObj.ram,
                    //   this.baseObj.bandwidth,
                    //   this.baseObj.hardDisks,
                    //   this.baseObj.defense
                    // )

                    done();

                    window.$message.success('请及时支付！');
                    // router.push({
                    //   name: 'orderdetail',
                    //   query: {
                    //     orderNo: res.data.orderNo,
                    //   },
                    // });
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

  // 根据按钮进行不同云服务器操作
  const btnClick = async (str: any, id: any, appContext: any) => {
    console.log(str, id);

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
    ]);

    switch (str) {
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
        console.log('您确定要执行 重装系统 操作吗？');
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
        console.log('您确定要执行 续费 操作吗？');
        await renewServerH(id, appContext);
        break;

      case '升级':
        t = '您确定要执行 升级 操作吗？';
        console.log('您确定要执行 升级 操作吗？');
        await upgradeServerH(id, appContext);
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
