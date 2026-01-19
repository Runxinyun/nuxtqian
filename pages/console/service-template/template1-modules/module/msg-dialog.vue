<template>
  <el-card shadow="never" class="workorder-card" v-loading="loading" element-loading-text="加载中...">
    <template #header>
      <div class="card-header">
        <div class="header-top">
          <div class="header-title">
            <Icon name="mdi:ticket" class="title-icon" />
            <span class="title-text">{{ workorderInfo?.title || '工单详情' }}</span>
          </div>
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
                <el-tag 
                  size="small" 
                  :type="workorderInfo?.statusReply === 1 ? 'success' : 'danger'"
                  effect="light"
                  class="status-tag"
                >
                  <Icon :name="workorderInfo?.statusReply === 1 ? 'mdi:check-circle' : 'mdi:clock-alert'" class="mr-1" />
                  {{ workorderInfo?.statusReply === 1 ? '已回复' : '未回复' }}
                </el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div class="chat-area">
      <el-scrollbar ref="wrapRef" height="350px" class="message-scrollbar">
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
                <!-- 如果消息包含图片 -->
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
                <!-- 如果有文字内容 -->
                <template v-if="message.content">
                  <div class="message-content-text">{{ message.content }}</div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </el-scrollbar>
    </div>

    <template #footer>
      <div class="input-area">
        <!-- 图片预览区域 -->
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
    </template>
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
  return /\.(jpeg|jpg|gif|png|webp|bmp)$/i.test(url) || (url.startsWith('http') && url.includes('image'));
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

// 解析消息内容（支持文本+图片混合）
const parseMessageContent = (content: string) => {
  if (!content) return { content: '', images: [] };
  
  const parts = content.split('|||');
  const images: string[] = [];
  let textContent = '';
  
  parts.forEach((part) => {
    if (isImageUrl(part)) {
      images.push(part);
    } else if (part.trim()) {
      textContent = textContent ? `${textContent}\n${part}` : part;
    }
  });
  
  return {
    content: textContent,
    images: images,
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
// 卡片整体样式
.workorder-card {
  :deep(.el-card__header) {
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    border-bottom: 1px solid #e4e7ed;
  }

  :deep(.el-card__body) {
    padding: 16px;
  }
}

// 头部信息区域
.card-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  // 顶部标题栏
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

// 聊天区域
.chat-area {
  width: 750px;
  
  .message-scrollbar {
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
