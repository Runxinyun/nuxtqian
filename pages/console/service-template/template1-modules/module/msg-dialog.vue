<template>
  <el-card shadow="never" class="workorder-card" v-loading="loading" element-loading-text="加载中...">
    <div class="workorder-layout">
      <div class="workorder-main">
        <div class="chat-area">
          <el-scrollbar ref="wrapRef" height="100%" class="message-scrollbar">
            <div class="messages-container">
              <div
                v-for="(message, index) in messages"
                :key="index"
                :class="['message', message.sender === 'me' ? 'right' : 'left']"
              >
                <div class="message-bubble">
                  <div class="message-time">
                    <Icon name="mdi:clock-outline" class="time-icon" />
                    <span>{{ message.time || '...' }}</span>
                  </div>

                  <div class="message-text">
                    <template v-if="message.images && message.images.length > 0">
                      <div class="message-images">
                        <el-image
                          v-for="(img, imgIndex) in message.images"
                          :key="imgIndex"
                          :src="img"
                          class="message-image"
                          :preview-src-list="message.images"
                          :initial-index="imgIndex"
                          fit="cover"
                          hide-on-click-modal
                          :preview-teleported="true"
                        >
                          <template #error>
                            <div class="image-error">
                              <Icon name="mdi:image-broken" class="text-2xl" />
                              <div class="text-xs mt-1">图片加载失败</div>
                            </div>
                          </template>
                        </el-image>
                      </div>
                    </template>
                    <template v-if="message.content">
                      <div class="message-content-text">{{ message.content }}</div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </el-scrollbar>
        </div>

        <div class="input-area">
          <div v-if="uploadedImages.length > 0" class="image-preview-area">
            <div
              v-for="(img, index) in uploadedImages"
              :key="index"
              class="preview-item"
            >
              <el-image
                :src="img"
                class="preview-image"
                fit="cover"
                :preview-src-list="[img]"
              />
              <div class="remove-btn" @click="removeImage(index)">
                <Icon name="mdi:close-circle" />
              </div>
            </div>
          </div>

          <div class="input-wrapper">
            <el-input
              :rows="3"
              type="textarea"
              resize="none"
              v-model="ipt"
              class="message-input"
              placeholder="请输入您想咨询的问题..."
              @keyup.enter.exact="keydownH"
              :disabled="props.row?.statusOut === 1"
            />
          </div>

          <div class="action-buttons">
            <el-upload
              class="upload-button"
              action="#"
              :http-request="handleUpload"
              :show-file-list="false"
              accept=".jpg,.jpeg,.png,.gif,.webp"
              :disabled="props.row?.statusOut === 1"
              multiple
            >
              <el-button
                :disabled="props.row?.statusOut === 1"
                class="btn-upload"
              >
                <Icon class="text-lg" name="mdi:image-outline" />
                <span class="ml-1">上传图片</span>
              </el-button>
            </el-upload>

            <el-button
              @click="keydownH"
              type="primary"
              :disabled="props.row?.statusOut === 1 || (ipt.length === 0 && uploadedImages.length === 0)"
              class="btn-send"
            >
              <Icon class="text-lg" name="mdi:send" />
              <span class="ml-2">发送</span>
            </el-button>
          </div>
        </div>
      </div>

      <aside class="workorder-sidebar">
        <div class="sidebar-panel">
          <div class="sidebar-head">
            <div class="header-title">
              <Icon name="mdi:ticket" class="title-icon" />
              <span class="title-text">{{ workorderInfo?.title || '工单详情' }}</span>
            </div>
          </div>

          <div class="header-info">
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">
                  <Icon name="mdi:pound" class="label-icon" />
                  <span>工单编号</span>
                </div>
                <div class="info-value text-primary">{{ workorderInfo?.id || '-' }}</div>
              </div>

              <div class="info-item">
                <div class="info-label">
                  <Icon name="mdi:shape" class="label-icon" />
                  <span>分类</span>
                </div>
                <div class="info-value">{{ workorderInfo?.productName || '-' }}</div>
              </div>

              <div class="info-item">
                <div class="info-label">
                  <Icon name="mdi:ip-network-outline" class="label-icon" />
                  <span>关联产品IP</span>
                </div>
                <div class="info-value text-primary">{{ workorderInfo?.productIp || props.row?.productIp || '-' }}</div>
              </div>

              <div class="info-item">
                <div class="info-label">
                  <Icon name="mdi:clock-outline" class="label-icon" />
                  <span>创建时间</span>
                </div>
                <div class="info-value">{{ formatDate(workorderInfo?.orderCreateTime) }}</div>
              </div>

              <div class="info-item">
                <div class="info-label">
                  <Icon name="mdi:comment-check" class="label-icon" />
                  <span>回复状态</span>
                </div>
                <div class="info-value">
                  <span
                    class="enterprise-tag"
                    :class="
                      workorderInfo?.statusReply === 1
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-red-50 text-red-700 border-red-200'
                    "
                  >
                    <Icon
                      :name="workorderInfo?.statusReply === 1 ? 'mdi:check-circle' : 'mdi:clock-alert'"
                      class="enterprise-tag__icon"
                    />
                    <span class="enterprise-tag__text">
                      {{ workorderInfo?.statusReply === 1 ? '已回复' : '未回复' }}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="sidebar-illustration" aria-hidden="true">
            <div class="sidebar-illustration__badge">
              <span class="sidebar-illustration__badge-dot"></span>
              在线服务中
            </div>
            <div class="sidebar-illustration__avatar">
              <Icon name="mdi:headset" class="sidebar-illustration__avatar-icon" />
            </div>
            <div class="sidebar-illustration__title">专属客服支持</div>
            <div class="sidebar-illustration__desc">
              提交问题后，客服会在当前工单会话中持续跟进并回复处理进度。
            </div>
          </div>

          <div class="sidebar-foot">
            <el-button
              :disabled="workorderInfo?.statusOut === 1"
              :type="workorderInfo?.statusOut === 1 ? 'primary' : 'success'"
              size="small"
              @click="setWorkorderSolvedH"
              class="action-btn"
              :plain="workorderInfo?.statusOut !== 1"
            >
              <Icon :name="workorderInfo?.statusOut === 1 ? 'mdi:check-circle' : 'mdi:check'" class="mr-1" />
              {{ workorderInfo?.statusOut === 1 ? '已解决' : '标记为已解决' }}
            </el-button>
          </div>
        </div>
      </aside>
    </div>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, nextTick, onMounted, isRef } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { ElMessage } from 'element-plus';
import type { UploadRequestOptions } from 'element-plus';

const props = defineProps({
  row: {
    type: Object,
    default: null,
  },
});

// 工单基础信息
let workorderInfo: any = ref(null);
const ipt = ref('');
let wrapRef = ref();
let messages: any = ref([]);
// 上传的图片URL列表
const uploadedImages = ref<string[]>([]);
const MAX_IMAGE_SIZE_MB = 5;
const MAX_IMAGE_SIZE = MAX_IMAGE_SIZE_MB * 1024 * 1024;
// loading 状态
const loading = ref(false);

// --- 辅助函数 ---

// 1. 修复日期报错
const formatDate = (time: string | number | Date | undefined) => {
  if (!time) return '-';
  return useDateFormat(time, 'YYYY-MM-DD HH:mm:ss').value;
};

// 2. 判断图片
const isImageUrl = (url: string) => {
  if (!url || typeof url !== 'string') return false;
  const value = url.trim();
  return (
    /^data:image\//i.test(value) ||
    /\.(jpeg|jpg|gif|png|webp|bmp)(\?.*)?$/i.test(value) ||
    (value.startsWith('http') && value.includes('image'))
  );
};

// 3. 滚动到底部 (核心方法)
const scrollToBottom = () => {
  // 必须使用 nextTick 等待 DOM 更新完数据后再滚动
  nextTick(() => {
    if (wrapRef.value) {
      // Element Plus Scrollbar 的滚动方法
      wrapRef.value.setScrollTop(wrapRef.value.wrapRef.scrollHeight);
    }
  });
};

// --- API 逻辑 ---

// 解析消息内容（支持文本 + 图片 URL + base64 Data URL 混合）
const parseMessageContent = (content: string) => {
  if (!content) return { content: '', images: [] };

  const images: string[] = [];
  let remainingContent = content;

  // 兼容 data:image/png;base64,... 这类直接内嵌在消息里的图片数据
  const dataImageMatches = content.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=\r\n]+/g) || [];
  dataImageMatches.forEach((match) => {
    const normalized = match.replace(/\s+/g, '');
    if (normalized) images.push(normalized);
    remainingContent = remainingContent.replace(match, '');
  });

  const parts = remainingContent
    .split('|||')
    .map((part) => part.trim())
    .filter(Boolean);

  let textContent = '';
  parts.forEach((part) => {
    if (isImageUrl(part)) {
      images.push(part);
    } else {
      textContent = textContent ? `${textContent}\n${part}` : part;
    }
  });

  return {
    content: textContent.trim(),
    images: [...new Set(images)],
  };
};

// 获取工单消息列表
const getWorkorderMessages = async () => {
  if (!props.row?.id) return;

  try {
    const { data: res } = await useApiFetch(`/workorder/message/findMessage/${props.row.id}`);
    const result = isRef(res) ? res.value : res;

    if (result && result.code === 200) {
      messages.value = result.data.map((item: any) => {
        const isMe = item.clientId === props.row.clientId;
        const parsed = parseMessageContent(item.messageContent);
        
        return {
          sender: isMe ? 'me' : 'other',
          content: parsed.content,
          images: parsed.images,
          time: item.createTime ? formatDate(item.createTime) : '',
        };
      });
      
      // 首次加载后滚动到底部
      scrollToBottom();
    }
  } catch (error) {
    console.error('获取消息列表失败:', error);
    ElMessage.error('获取消息列表失败');
  }
};

// 获取工单基础信息
const getWorkorderDetailH = async () => {
  if (!props.row) return;

  try {
    const { data: res } = await useApiFetch(`/workorder/findMessage/${props.row.id}`);
    const result = isRef(res) ? res.value : res;
    if (result && result.code === 200) {
      workorderInfo.value = result.data;
    }
  } catch (error) {
    console.error('获取工单详情失败:', error);
    ElMessage.error('获取工单详情失败');
  }
};

// 初始化数据
const initData = async () => {
  loading.value = true;
  try {
    // 并行请求工单详情和消息列表
    await Promise.all([
      getWorkorderDetailH(),
      getWorkorderMessages()
    ]);
  } finally {
    loading.value = false;
  }
};

// 设置已解决
const setWorkorderSolvedH = async () => {
  if (props.row) {
    try {
      loading.value = true;
      const { data: res } = await useApiFetch(`/workorder/setStatusOut/${props.row.id}`, { method: 'post' });
      const result = isRef(res) ? res.value : res;
      if (result && result.code === 200) {
        window.$message?.success('设置成功');
        // 更新本地状态
        workorderInfo.value.statusOut = 1;
        if (props.row) props.row.statusOut = 1;
      }
    } catch (error) {
      console.error('设置失败:', error);
      ElMessage.error('设置失败');
    } finally {
      loading.value = false;
    }
  }
};

// 初始化：只请求一次
onMounted(() => {
  initData();
});

// --- 发送逻辑 ---
const sendMessage = async (content: string) => {
  if (props.row.statusOut === 1) {
    window.$message?.warning('工单已解决');
    return;
  }

  const { data: res } = await useApiFetch('/workorder/message/add', {
    method: 'post',
    body: {
      clientId: props.row.clientId,
      workOrderId: props.row.id,
      messageContent: content,
    },
  });

  const result = isRef(res) ? res.value : res;

  if (result && result.code === 200) {
    return true;
  }
  return false;
};

// 发送按钮点击事件
const keydownH: any = async (e?: KeyboardEvent) => {
  // 如果按下的是 Shift+Enter，不发送，只换行
  if (e && e.shiftKey) {
    return;
  }
  
  // 如果没有文本也没有图片，不发送
  if (ipt.value.length === 0 && uploadedImages.value.length === 0) {
    return;
  }
  
  // 阻止默认换行行为
  if (e) {
    e.preventDefault();
  }

  loading.value = true;
  try {
    // 合并文本和图片为一条消息
    let messageContent = '';
    
    // 如果有文本，添加文本
    if (ipt.value.trim()) {
      messageContent = ipt.value.trim();
    }
    
    // 如果有图片，添加图片URL（用特殊分隔符连接）
    if (uploadedImages.value.length > 0) {
      const imageUrls = uploadedImages.value.join('|||');
      if (messageContent) {
        // 如果既有文本又有图片，用分隔符连接
        messageContent = `${messageContent}|||${imageUrls}`;
      } else {
        // 如果只有图片
        messageContent = imageUrls;
      }
    }
    
    // 发送一条消息
    const success = await sendMessage(messageContent);
    if (!success) {
      ElMessage.error('发送失败');
      return;
    }

    // 发送成功后，清空输入框和图片列表
    ipt.value = '';
    uploadedImages.value = [];
    window.$message?.success('发送成功');
    
    // 重新获取消息列表
    await getWorkorderMessages();
  } catch (error) {
    console.error('发送失败:', error);
    ElMessage.error('发送失败');
  } finally {
    loading.value = false;
  }
};

// 移除图片
const removeImage = (index: number) => {
  uploadedImages.value.splice(index, 1);
};

// --- 上传逻辑 ---
const handleUpload = async (options: UploadRequestOptions) => {
  if (props.row.statusOut === 1) {
    window.$message?.warning('工单已解决');
    return;
  }
  if (options.file.size > MAX_IMAGE_SIZE) {
    ElMessage.warning(`图片大小不能超过 ${MAX_IMAGE_SIZE_MB}MB`);
    return;
  }

  try {
    const formData0 = new FormData();
    formData0.append('file', options.file);

    // 显示上传中提示
    const loading = ElMessage({
      message: '图片上传中...',
      type: 'info',
      duration: 0,
    });

    const { data: res0 } = await useApiFetch('/tools/file/uploadDynamicReturnUrl', {
      method: 'post',
      body: formData0,
    });
    const result0 = isRef(res0) ? res0.value : res0;

    loading.close();

    if (result0 && result0.code === 200) {
      // 上传成功后，将图片URL添加到预览列表
      uploadedImages.value.push(result0.data);
      ElMessage.success('图片上传成功');
    } else {
      ElMessage.error('上传失败');
    }
  } catch (error) {
    console.error(error);
    ElMessage.error('上传出错');
  }
};

defineExpose({
  getWorkorderDetailH,
});
</script>

<style lang="scss" scoped>
.workorder-card {
  width: 100%;
  max-width: 1080px;
  min-width: 0;
  margin: 0 auto;

  :deep(.el-card__header) {
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    border-bottom: 1px solid #e4e7ed;
  }

  :deep(.el-card__body) {
    padding: 16px;
  }
}

.workorder-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 20px;
  align-items: stretch;
  width: 100%;
  min-width: 0;
}

.workorder-main {
  min-width: 0;
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.workorder-sidebar {
  position: sticky;
  top: 0;
  align-self: stretch;
}

.sidebar-panel {
  border: 1px solid #e4e7ed;
  border-radius: 12px;
  background: linear-gradient(180deg, #fafcff 0%, #ffffff 100%);
  padding: 14px 14px 10px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.sidebar-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 10px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 10px;

  .title-icon {
    font-size: 22px;
    color: var(--el-color-primary);
  }

  .title-text {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.action-btn {
  width: fit-content;
  border-radius: 6px;
  font-weight: 500;
  padding: 8px 16px;
  transition: all 0.3s;
  display: flex;
  align-items: center;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 1;
    cursor: default;
  }
}

.header-info {
  flex: 1;

  .info-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .info-item {
    display: flex;
    flex-direction: column;
    gap: 4px;

    .info-label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #909399;
      font-weight: 500;

      .label-icon {
        font-size: 14px;
        color: #909399;
      }
    }

    .info-value {
      font-size: 14px;
      color: #303133;
      padding-left: 20px;
      word-break: break-word;
      line-height: 1.45;

      &.text-primary {
        color: var(--el-color-primary);
        font-weight: 600;
        font-family: 'Consolas', 'Monaco', monospace;
      }
    }

    .status-tag {
      font-weight: 500;
      padding: 3px 9px;
      display: inline-flex;
      align-items: center;
      width: fit-content;
      border-radius: 4px;
    }
  }
}

.sidebar-foot {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #ebeef5;
  display: flex;
  justify-content: flex-start;
}

.sidebar-illustration {
  margin-top: 14px;
  min-height: 132px;
  border: 1px solid #dbeafe;
  border-radius: 14px;
  background:
    radial-gradient(circle at top right, rgba(191, 219, 254, 0.55), transparent 34%),
    linear-gradient(180deg, #f8fbff 0%, #f3f8ff 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 14px;
  color: #93a4bf;
}

.sidebar-illustration__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  background: #ecfdf3;
  color: #16a34a;
  font-size: 11px;
  font-weight: 600;
}

.sidebar-illustration__badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.12);
}

.sidebar-illustration__avatar {
  width: 68px;
  height: 68px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffffff 0%, #eaf2ff 100%);
  border: 1px solid #dbeafe;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.12);
}

.sidebar-illustration__avatar-icon {
  font-size: 34px;
  color: #4f8df7;
}

.sidebar-illustration__title {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.sidebar-illustration__desc {
  max-width: 220px;
  text-align: center;
  font-size: 12px;
  line-height: 1.6;
  color: #94a3b8;
}

// 兼容旧结构类名，保留样式定义
.card-header {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .header-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 16px;
    border-bottom: 1px solid #ebeef5;
    
    .header-title {
      display: flex;
      align-items: center;
      gap: 10px;
      
      .title-icon {
        font-size: 22px;
        color: var(--el-color-primary);
      }
      
      .title-text {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        max-width: 500px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    
    .action-btn {
      border-radius: 6px;
      font-weight: 500;
      padding: 8px 16px;
      transition: all 0.3s;
      display: flex;
      align-items: center;

      &:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
      }
      
      &:active:not(:disabled) {
        transform: translateY(0);
      }
      
      // 已解决状态：蓝色，不禁用，可点击预览
      &:disabled {
        opacity: 1;
        cursor: default;
      }
    }
  }
  
  // 信息网格布局
  .header-info {
    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px 32px;
    }
    
    .info-item {
      display: flex;
      flex-direction: column;
      gap: 6px;
      
      .info-label {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: #909399;
        font-weight: 500;
        
        .label-icon {
          font-size: 14px;
          color: #909399;
        }
      }
      
      .info-value {
        font-size: 14px;
        color: #303133;
        padding-left: 20px;
        
        &.text-primary {
          color: var(--el-color-primary);
          font-weight: 600;
          font-family: 'Consolas', 'Monaco', monospace;
        }
      }
      
      .status-tag {
        font-weight: 500;
        padding: 4px 10px;
        display: inline-flex;
        align-items: center;
        width: fit-content;
        border-radius: 4px;
      }
    }
  }
}

.chat-area {
  width: 100%;
  flex: 1;
  min-height: 0;
  display: flex;
  
  .message-scrollbar {
    flex: 1;

    :deep(.el-scrollbar__wrap) {
      overflow-x: hidden;
    }
  }

  .messages-container {
    padding: 16px;
    min-height: 350px;
  }
}

// 消息样式
.message {
  display: flex;
  margin-bottom: 16px;
  animation: messageSlideIn 0.3s ease;

  &.left {
    justify-content: flex-start;
  }

  &.right {
    justify-content: flex-end;
  }
}

@keyframes messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message-bubble {
  max-width: 65%;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.message-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #909399;
  padding: 0 4px;

  .time-icon {
    font-size: 13px;
  }
}

.message.right .message-time {
  justify-content: flex-end;
  color: #909399;
}

.message-text {
  padding: 10px 14px;
  border-radius: 12px;
  background-color: #f5f7fa;
  color: #303133;
  word-break: break-word;
  line-height: 1.6;
  font-size: 14px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  transition: all 0.2s;
  display: flex;
  flex-direction: column;
  gap: 8px;

  &:hover {
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
  }
}

.message.right .message-text {
  background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
  color: white;
  border-bottom-right-radius: 4px;
}

.message.left .message-text {
  background-color: #f5f7fa;
  border-bottom-left-radius: 4px;
}

// 消息中的文字内容
.message-content-text {
  line-height: 1.6;
  white-space: pre-wrap;
}

// 消息中的图片区域
.message-images {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

// 图片消息样式
.message-image {
  width: 160px;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  background: rgba(0, 0, 0, 0.05);

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  :deep(.el-image__inner) {
    border-radius: 8px;
  }
  
  :deep(.el-image__wrapper) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.message.right .message-image {
  background: rgba(255, 255, 255, 0.2);
}

.image-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  color: #909399;
  background: #f5f7fa;
  border-radius: 8px;
  min-width: 120px;
  min-height: 80px;
}

// 输入区域样式优化
.input-area {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin-top: auto;
}

@media (max-width: 1100px) {
  .workorder-card {
    max-width: 920px;
  }

  .workorder-layout {
    grid-template-columns: minmax(0, 1fr) 280px;
  }

  .workorder-sidebar {
    position: sticky;
    order: initial;
  }
}

@media (max-width: 860px) {
  .workorder-card {
    width: 100%;
  }

  .workorder-layout {
    grid-template-columns: 1fr;
  }

  .workorder-sidebar {
    position: static;
    order: -1;
  }

  .message-bubble {
    max-width: 82%;
  }
}

// 图片预览区域
.image-preview-area {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 8px;
  
  .preview-item {
    position: relative;
    width: 80px;
    height: 80px;
    border-radius: 6px;
    overflow: hidden;
    border: 2px solid #e4e7ed;
    transition: all 0.3s;
    
    &:hover {
      border-color: var(--el-color-primary);
      transform: scale(1.05);
      
      .remove-btn {
        opacity: 1;
      }
    }
    
    .preview-image {
      width: 100%;
      height: 100%;
      cursor: pointer;
    }
    
    .remove-btn {
      position: absolute;
      top: -6px;
      right: -6px;
      width: 20px;
      height: 20px;
      background: #f56c6c;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      transition: all 0.3s;
      color: white;
      font-size: 16px;
      box-shadow: 0 2px 6px rgba(245, 108, 108, 0.4);
      
      &:hover {
        background: #f56c6c;
        transform: scale(1.1);
      }
    }
  }
}

.input-wrapper {
  width: 100%;
  
  .message-input {
    :deep(.el-textarea__inner) {
      border-radius: 8px;
      border: 1px solid #dcdfe6;
      padding: 12px;
      font-size: 14px;
      line-height: 1.5;
      transition: all 0.3s;
      
      &:hover {
        border-color: #c0c4cc;
      }
      
      &:focus {
        border-color: var(--el-color-primary);
        box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
      }
      
      &::placeholder {
        color: #a8abb2;
      }
    }
  }
}

.action-buttons {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  
  .upload-button {
    .btn-upload {
      border-radius: 8px;
      padding: 9px 20px;
      display: flex;
      align-items: center;
      transition: all 0.3s;
      border: 1px solid #dcdfe6;
      background: #fff;
      color: #606266;
      
      &:hover:not(:disabled) {
        border-color: var(--el-color-primary);
        color: var(--el-color-primary);
        background: #ecf5ff;
      }
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    }
  }
  
  .btn-send {
    border-radius: 8px;
    padding: 9px 24px;
    display: flex;
    align-items: center;
    font-weight: 500;
    transition: all 0.3s;
    min-width: 100px;
    justify-content: center;
    
    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
    }
    
    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
      transform: none;
    }
  }
}
</style>
