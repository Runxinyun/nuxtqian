<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <!-- <el-steps simple style="max-width: 800px; height: 36px" :active="active" finish-status="success">
          <el-step title="1 工单受理" />
          <el-step title="2 工单处理中" />
          <el-step title="3 工单完成确认" />
        </el-steps> -->
        <el-descriptions>
          <el-descriptions-item label="标题:">{{ workorderInfo?.title }}</el-descriptions-item>
          <el-descriptions-item label="工单编号:">{{ workorderInfo?.id }}</el-descriptions-item>
          <el-descriptions-item label="分类:">{{ workorderInfo?.productName }}</el-descriptions-item>
          <el-descriptions-item label="创建时间:">
            {{ useDateFormat(workorderInfo?.orderCreateTime, 'YYYY-MM-DD HH:mm:ss') }}
          </el-descriptions-item>
          <el-descriptions-item label="回复状态:">
            <el-tag size="small" :type="workorderInfo?.statusReply === 1 ? 'success' : 'danger'">{{
              workorderInfo?.statusReply === 1 ? '已回复' : '未回复'
            }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="操作:">
            <el-button
              :disabled="workorderInfo?.statusOut === 1"
              :type="workorderInfo?.statusOut === 1 ? 'danger' : 'success'"
              @click="setWorkorderSolvedH"
              >设置工单为已解决</el-button
            >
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
              <span> 2025-02-07 16:26:49</span>
            </p>
            {{ message.text }}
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
        >
        </el-input>
        <el-button @click="keydownH" type="primary" size="large">
          <div v-if="ipt.length !== 0" class="flex items-center gap-x-3">
            <Icon class="text-xl" name="mdi:send" />
            <span>发送</span>
          </div>

          <el-upload
            v-else
            v-model:file-list="fileList"
            class="upload-demo"
            action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
            multiple
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :before-remove="beforeRemove"
            :limit="3"
            :on-exceed="handleExceed"
            :show-file-list="false"
          >
            <el-button type="primary">
              <Icon class="text-2xl" name="mdi:attachment" />
            </el-button>
          </el-upload>
        </el-button>
      </div>
    </template>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, nextTick, onMounted } from 'vue';
import { useDateFormat, useIntervalFn } from '@vueuse/core';
import { ElMessage, ElMessageBox } from 'element-plus';

import type { UploadProps, UploadUserFile } from 'element-plus';

const props = defineProps({
  row: {
    type: Object,
    default: null,
  },
});
//工单基础信息
let workorderInfo: any = ref(null);
// 获取工单详情
const getWorkorderDetailH = async () => {
  if (props.row) {
    const { data: res } = await useApiFetch(`/member/workorder/findMessage/${props.row.id}`);
    if (res.code === 200) {
      console.log(res, '工单详情');
      workorderInfo.value = res.data;
    }
  }
};
// 设置工单为已解决
const setWorkorderSolvedH = async () => {
  if (props.row) {
    const { data: res } = await useApiFetch(`/member/workorder/setStatusOut/${props.row.id}`, { method: 'post' });
    if (res.code === 200) {
      window.$message.success('设置成功');
      getWorkorderDetailH();
    }
  }
};

onMounted(() => {
  getWorkorderDetailH();
});

const ipt = ref('');
let wrapRef = ref();

let messages: any = ref([]);

const { pause, resume, isActive } = useIntervalFn(async () => {
  // 获取聊天信息

  const { data: res } = await useApiFetch(`/member/workorder/message/findMessage/${props.row.id}`);
  if (res.code === 200) {
    console.log(res, '聊天信息');
    messages.value = res.data.map((item: any) => {
      if (item.clientId === props.row.clientId) {
        return { sender: 'me', text: item.messageContent };
      } else {
        return { sender: 'other', text: item.messageContent };
      }
    });
  }
}, 1000);

const fileList = ref<UploadUserFile[]>([
  {
    name: 'element-plus-logo.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
  {
    name: 'element-plus-logo2.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
]);

const handleRemove: UploadProps['onRemove'] = (file, uploadFiles) => {
  console.log(file, uploadFiles);
};

const handlePreview: UploadProps['onPreview'] = (uploadFile) => {
  console.log(uploadFile);
};

const handleExceed: UploadProps['onExceed'] = (files, uploadFiles) => {
  ElMessage.warning(
    `The limit is 3, you selected ${files.length} files this time, add up to ${
      files.length + uploadFiles.length
    } totally`
  );
};

const beforeRemove: UploadProps['beforeRemove'] = (uploadFile, uploadFiles) => {
  return ElMessageBox.confirm(`Cancel the transfer of ${uploadFile.name} ?`).then(
    () => true,
    () => false
  );
};
// 输入框回车事件
const keydownH: any = async (e: KeyboardEvent) => {
  if (props.row.statusOut === 1) {
    window.$message?.warning('工单已解决');
  } else {
    if (ipt.value.length === 0) return;
    console.log(props.row, 'KK');
    const { data: res } = await useApiFetch('/member/workorder/message/add', {
      method: 'post',
      body: {
        clientId: props.row.clientId,
        workOrderId: props.row.id,
        messageContent: ipt.value,
      },
    });
    if (res.code === 200) {
      console.log(res, '聊天信息');
      ipt.value = '';
      // 获取聊天信息
      const { data: res2 } = await useApiFetch(`/member/workorder/message/findMessage/${props.row.id}`);
      if (res2.code === 200) {
        console.log(res2, '聊天信息');
        messages.value = res2.data.map((item: any) => {
          if (item.clientId === props.row.clientId) {
            return { sender: 'me', text: item.messageContent };
          } else {
            return { sender: 'other', text: item.messageContent };
          }
        });
      }
      // 等待 DOM 更新后滚动到底部
      nextTick(() => {
        console.log(wrapRef.value);

        wrapRef.value?.scrollTo(0, wrapRef.value.wrapRef.scrollHeight);
      });
    }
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
}

.message.right .message-content {
  background-color: var(--el-color-primary);
  color: white;
}
</style>
