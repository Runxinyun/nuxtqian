<template>
  <div class="admin">
    <div class="textbox">
      <div class="rpay">
        <div class="pl">
          <Vue3NextQrcode :text="props.link" />

          <el-button type="success"
            class="plbottom">请打开手机微信，扫一扫完成支付</el-button>
        </div>
        <img class="pr"
          :src="ewm"
          alt="" />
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
import { ref } from 'vue';
import ewm from '@/assets/img/wxTips.png';
import { Vue3NextQrcode } from 'vue3-next-qrcode';
import 'vue3-next-qrcode/es/style.css';
const props = defineProps({
  link: {
    type: String,
    default: '',
  },
});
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
      height: 304px;
      gap: 0px 42px;
      padding: 32px 40px;
      box-sizing: border-box;
      border: 1px solid var(--el-border-color);

      .pl {
        display: flex;
        justify-content: space-between;
        flex-direction: column;
        width: 200px;
        height: 100%;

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

      .pr {
        width: 200px;
        height: 182px;
        object-fit: cover;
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
