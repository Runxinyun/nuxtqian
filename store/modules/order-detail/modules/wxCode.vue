<template>
  <div class="admin">
    <div class="textbox">
      <div class="rpay">
        <div class="pl">
          <Vue3NextQrcode :text="props.link" />
          <div v-if="props.orderNo || props.expireTime" class="meta-box">
            <p v-if="props.orderNo" class="meta-text">订单号：{{ props.orderNo }}</p>
            <p v-if="props.expireTime" class="meta-text">有效期：{{ props.expireTime }}</p>
          </div>
          <el-button type="success" class="plbottom">{{ scanTip }}</el-button>
        </div>
        <div v-if="showWechatGuide" class="pr-wrap">
          <img class="pr" :src="ewm" alt="" />
        </div>
        <div v-else class="pr-placeholder">
          <Icon :name="sideIcon" class="placeholder-icon" />
          <p class="placeholder-text">{{ sideText }}</p>
        </div>
      </div>
      <div class="h1">
        <span>
          <my-svg name="notice" />
        </span>
        抵制一切洗钱、诈骗、套现等非法行为！否则将追究相应法律责任！
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import ewm from '@/assets/img/wxTips.png';
import { Vue3NextQrcode } from 'vue3-next-qrcode';
import 'vue3-next-qrcode/es/style.css';
const props = defineProps({
  link: {
    type: String,
    default: '',
  },
  payChannel: {
    type: String,
    default: 'wechat',
  },
  orderNo: {
    type: String,
    default: '',
  },
  expireTime: {
    type: String,
    default: '',
  },
});

const showWechatGuide = computed(() => props.payChannel === 'wechat');
const scanTip = computed(() => (props.payChannel === 'alipay' ? '请打开手机支付宝，扫一扫完成支付' : '请打开手机微信，扫一扫完成支付'));
const sideIcon = computed(() => (props.payChannel === 'alipay' ? 'simple-icons:alipay' : 'mdi:qrcode-scan'));
const sideText = computed(() => (props.payChannel === 'alipay' ? '支付宝扫码支付' : '扫码支付'));
</script>

<style lang="scss" scoped>
@mixin payNumber {
  font-size: 26px;
  font-family: 'han';
  color: #ff8400;
}

.admin {
  font-family: 'han';

  :deep(.el-dialog) {
    max-width: 600px;
    border-radius: 9px 9px 9px 9px;
    padding: 26px;
  }

  .textbox {
    .t1 {
      font-size: 12px;
      text-align: center;
      line-height: 17px;
    }

    .t2 {
      @include payNumber;
      text-align: center;
      line-height: 60px;
      font-size: 36px;
    }

    .rpay {
      display: flex;
      min-height: 304px;
      height: auto;
      align-items: flex-start;
      gap: 0px 42px;
      padding: 32px 40px;
      box-sizing: border-box;
      border: 1px solid var(--el-border-color);

      .pl {
        display: flex;
        justify-content: flex-start;
        flex-direction: column;
        width: 200px;
        min-height: 100%;
        gap: 12px;

        .meta-box {
          width: 100%;
          padding: 8px 10px;
          background: #f8fafc;
          border: 1px solid var(--el-border-color-light);
          border-radius: 6px;
        }

        .meta-text {
          margin: 0;
          font-size: 12px;
          line-height: 18px;
          color: #475569;
          word-break: break-all;
        }

        .pltop {
          width: 100%;
          height: 200px;
        }

        .plbottom {
          width: 100%;
          font-size: 12px;
          border-radius: 0;
          height: 26px;
        }
      }

      .pr-wrap,
      .pr-placeholder {
        width: 200px;
        height: 182px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid var(--el-border-color-light);
      }

      .pr {
        width: 200px;
        height: 182px;
        object-fit: cover;
      }

      .placeholder-icon {
        width: 56px;
        height: 56px;
        color: #1677ff;
      }

      .placeholder-text {
        margin: 12px 0 0;
        font-size: 14px;
        color: #475569;
      }
    }
  }

  .h1 {
    display: flex;
    align-items: center;
    background-color: #ffffd2;
    color: #f20;
    padding: 0px 60px;
    line-height: 36px;
    font-size: 12px;

    span {
      width: 20px;
      height: 20px;
      margin-right: 15px;
    }
  }
}

:deep(.ray-qrcode) {
  display: block;
  flex-shrink: 0;
  width: 200px;
  height: 200px;

  img {
    width: 200px;
    height: 200px;
  }
}
</style>

<!-- <style>
.ray-qrcode {
  width: 200px !important;
  height: 200px !important;
}
img {
  width: 200px !important;
  height: 200px !important;
}
</style> -->
