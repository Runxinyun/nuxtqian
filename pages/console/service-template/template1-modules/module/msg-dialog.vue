<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <el-descriptions>
          <el-descriptions-item label="标题:">{{ workorderInfo?.title }}</el-descriptions-item>
          <el-descriptions-item label="工单编号:">{{ workorderInfo?.id }}</el-descriptions-item>
          <el-descriptions-item label="分类:">{{ workorderInfo?.productName }}</el-descriptions-item>
          <el-descriptions-item label="创建时间:">
            {{ formatDate(workorderInfo?.orderCreateTime) }}
          </el-descriptions-item>
          <el-descriptions-item label="回复状态:">
            <el-tag size="small" :type="workorderInfo?.statusReply === 1 ? 'success' : 'danger'">
              {{ workorderInfo?.statusReply === 1 ? '已回复' : '未回复' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="操作:">
            <el-button
              :disabled="workorderInfo?.statusOut === 1"
              :type="workorderInfo?.statusOut === 1 ? 'danger' : 'success'"
              @click="setWorkorderSolvedH"
            >
              设置工单为已解决
            </el-button>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </template>

    <div class="w-[750px]">
      <el-scrollbar ref="wrapRef" height="250px">
        <div
          v-for="(message, index) in messages"
          :key="index"
          :class="['message', message.sender === 'me' ? 'right' : 'left']"
        >
          <div class="message-content">
            <p class="text-[11px] mb-[10px] flex items-center gap-x-2">
              <Icon
                name="mdi-clock"
                class="text-[15px]"
                :class="message.sender === 'me' ? 'text-[#fff]' : 'text-gray'"
              />
              <span> {{ message.time || '...' }}</span>
            </p>

            <template v-if="isImageUrl(message.text)">
              <el-image
                :src="message.text"
                class="bg-white rounded cursor-pointer"
                style="max-width: 200px; max-height: 150px"
                :preview-src-list="[message.text]"
                fit="contain"
                hide-on-click-modal
              >
                <template #error>
                  <div class="text-xs">图片加载失败</div>
                </template>
              </el-image>
            </template>
            <template v-else>
              {{ message.text }}
            </template>
          </div>
        </div>
      </el-scrollbar>
    </div>

    <template #footer>
      <div class="w-full flex justify-end items-center gap-x-4">
        <el-input
          :rows="2"
          type="textarea"
          resize="none"
          v-model="ipt"
          class="w-[80%]"
          placeholder="请输入您想咨询的问题!"
          @keyup.enter="keydownH"
          :disabled="props.row?.statusOut === 1"
        >
        </el-input>

        <el-button @click="keydownH" type="primary" size="large" :disabled="props.row?.statusOut === 1">
          <div v-if="ipt.length !== 0" class="flex items-center gap-x-3">
            <Icon class="text-xl" name="mdi:send" />
            <span>发送</span>
          </div>

          <el-upload
            v-else
            class="upload-demo"
            action="#"
            :http-request="handleUpload"
            :show-file-list="false"
            accept=".jpg,.jpeg,.png,.gif,.webp"
            :disabled="props.row?.statusOut === 1"
          >
            <el-button type="primary" :disabled="props.row?.statusOut === 1">
              <Icon class="text-2xl" name="mdi:attachment" />
            </el-button>
          </el-upload>
        </el-button>
      </div>
    </template>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, nextTick, onMounted, isRef } from 'vue';
import { useDateFormat, useIntervalFn } from '@vueuse/core';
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

// 获取详情
const getWorkorderDetailH = async () => {
  if (props.row) {
    const { data: res } = await useApiFetch(`/workorder/findMessage/${props.row.id}`);
    const result = isRef(res) ? res.value : res;
    if (result && result.code === 200) {
      workorderInfo.value = result.data;
    }
  }
};

// 设置已解决
const setWorkorderSolvedH = async () => {
  if (props.row) {
    const { data: res } = await useApiFetch(`/workorder/setStatusOut/${props.row.id}`, { method: 'post' });
    const result = isRef(res) ? res.value : res;
    if (result && result.code === 200) {
      window.$message?.success('设置成功');
      getWorkorderDetailH();
      if (props.row) props.row.statusOut = 1;
    }
  }
};

onMounted(() => {
  getWorkorderDetailH();
});

// --- 轮询获取消息 (修复自动滚动问题) ---
const { pause, resume, isActive } = useIntervalFn(async () => {
  if (!props.row?.id) return;

  const { data: res } = await useApiFetch(`/workorder/message/findMessage/${props.row.id}`);
  const result = isRef(res) ? res.value : res;

  if (result && result.code === 200) {
    // 1. 整理新数据
    const nextMessages = result.data.map((item: any) => {
      const isMe = item.clientId === props.row.clientId;
      return {
        sender: isMe ? 'me' : 'other',
        text: item.messageContent,
        time: item.createTime ? formatDate(item.createTime) : '',
      };
    });

    // 2. 【核心修复】比较长度：如果有新消息（长度变长），则更新并滚动
    if (nextMessages.length > messages.value.length) {
      messages.value = nextMessages;
      scrollToBottom(); // 触发滚动
    } else {
      // 如果长度一样（没新消息），只静默更新内容，不滚动，防止用户在看历史记录时乱跳
      messages.value = nextMessages;
    }
  }
}, 1000);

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
    // 发送成功后，手动调一次接口刷新列表，确保无延迟
    const { data: res2 } = await useApiFetch(`/workorder/message/findMessage/${props.row.id}`);
    const result2 = isRef(res2) ? res2.value : res2;

    if (result2 && result2.code === 200) {
      messages.value = result2.data.map((item: any) => {
        const isMe = item.clientId === props.row.clientId;
        return {
          sender: isMe ? 'me' : 'other',
          text: item.messageContent,
          time: item.createTime ? formatDate(item.createTime) : '',
        };
      });
      scrollToBottom(); // 发送肯定要滚动
    }
  }
};

const keydownH: any = async (e?: KeyboardEvent) => {
  if (ipt.value.length === 0) return;
  await sendMessage(ipt.value);
  ipt.value = '';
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

    const { data: res0 } = await useApiFetch('/tools/file/uploadDynamicReturnUrl', {
      method: 'post',
      body: formData0,
    });
    const result0 = isRef(res0) ? res0.value : res0;

    if (result0 && result0.code === 200) {
      await sendMessage(result0.data);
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
.chat-container {
  display: flex;
  flex-direction: column;
  width: 300px;
  margin: 0 auto;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.message {
  display: flex;
  margin-bottom: 10px;
}

.message.left {
  justify-content: flex-start;
}

.message.right {
  justify-content: flex-end;
}

.message-content {
  max-width: 70%;
  padding: 8px 12px;
  border-radius: 12px;
  background-color: #f1f1f1;
  word-break: break-all; /* 防止长链接撑破布局 */
}

.message.right .message-content {
  background-color: var(--el-color-primary);
  color: white;
}
</style>
