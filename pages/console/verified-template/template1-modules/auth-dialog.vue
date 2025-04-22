<template>
  <div class="code" v-if="link === '1'">
    <p style="text-align: left">您确定要提交吗？</p>
  </div>
  <div class="code flex flex-col gap-3" v-else>
    <p class="flex-center">请使用 <el-link type="primary">支付宝</el-link> 扫描下方二维码，进行人脸验证</p>
    <Vue3NextQrcode :text="link" />
    <p class="flex-center">此二维码有效期为 <el-button link type="primary">5分钟</el-button></p>
    <el-button link type="danger">请勿将二维码转发给其他人，以免造成财产损失！</el-button>
    <el-button class="status" :type="isAuth ? 'success' : 'danger'">
      {{ isAuth ? '认证已通过' : '认证未通过' }}
    </el-button>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import { Vue3NextQrcode } from 'vue3-next-qrcode';
import 'vue3-next-qrcode/es/style.css';

let link = ref('1');
let isAuth = ref(false);
defineExpose({
  link,
  isAuth,
});
</script>

<style lang="scss" scoped>
.code {
  width: 380px;
  height: 100%;
  justify-content: center;
  align-items: center;
  .status {
    width: 90%;
    height: 36px;
  }
}
.ray-qrcode {
  width: 380px;
  height: 100%;
  justify-content: center;
  align-items: center;
  gap: 10px 0;
}
</style>
