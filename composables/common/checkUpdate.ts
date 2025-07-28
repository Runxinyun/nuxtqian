export const useCheckUpdate = () => {
  // 检查是否有更新
  const checkUpdate = async () => {
    try {
      const res = await fetch('https://c00.reckonkvm.com/deploy/checkUpdate', {
        method: 'GET',
      });
      const data = await res.json();
      console.log(data, '检查是否有更新');

      if (data.data.status === 1) {
        window.$messagebox({
          title: '检测到新版本',
          message: '是否更新?',
          showCancelButton: true,
          confirmButtonText: '更新',
          cancelButtonText: '取消',
          beforeClose: async (action, instance, done) => {
            if (action === 'confirm') {
              try {
                console.log('准备更新新版本');

                // ✅ 发起更新请求
                const updateRes = await fetch('/api/triggerUpdate', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                });

                const updateData = await updateRes.json();
                console.log(updateData, '更新结果');

                if (updateData.code === 0) {
                  // ✅ 更新成功，可以提示用户刷新
                  window.$message.success('更新成功，服务即将重启！');
                } else {
                  window.$message.error('更新失败：' + updateData.message);
                }
              } catch (error) {
                console.error('更新过程异常', error);
                window.$message.error('请求更新失败，请联系管理员');
              } finally {
                done(); // 关闭弹窗
              }
            } else {
              done(); // 用户取消
            }
          },
        });
      }
    } catch (err) {
      console.error('检查更新失败', err);
      window.$message.error('检查更新失败');
    }
  };

  return {
    checkUpdate,
  };
};
