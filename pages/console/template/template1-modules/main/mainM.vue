<template>
  <div class="mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5">
    <div class="mainM-l">
      <div class="m1T">{{ $t('console_index.todoList') }}</div>
      <div class="itembox grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="item" v-for="(item, index) in cardData" :key="index">
          <span class="span0">
            <div class="n" :style="{ color: item.color }">
              <count-to :startVal="0" :endVal="item.n" :decimals="0" :duration="5000"></count-to>
            </div>
            <div class="t" :style="{ color: item.color }">个</div>
          </span>

          <div class="text-[13px] text-[#a0a2a3] transition-all flex items-center gap-x-2">
            <Icon :name="item.icon" class="text-[16px]" />
            <span class="text-nowrap">{{ item.t }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="mainM-r">
      <img class="mainM-rl" src="https://www.rxinyun.com/Uploads/2022-10-24/6355aafb7335a.jpg" alt="" />
      <div class="mainM-rr">
        <div class="t h-[70px] md:h-auto overflow-hidden text-ellipsis md:overflow-visible">
          {{ $t('console_index.noDownloadSlogan') }}
        </div>
        <el-button class="btn" type="primary" plain>{{ $t('console_index.suggest') }}</el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { CountTo } from 'vue3-count-to';
const { t } = useI18n();

let cardData = computed(() => {
  return [
    { n: 0, t: t('console_index.pendingRenewal'), color: '#F56C6C', icon: 'mdi:credit-card-refresh' },
    { n: 0, t: t('console_index.pendingPayment'), color: '#F56C6C', icon: 'mdi:cart-arrow-right' },
    { n: 0, t: t('console_index.pendingTicket'), color: '#F56C6C', icon: 'mdi:ticket-confirmation-outline' },
  ];
});
</script>

<style lang="scss" scoped>
.mainM {
  font-family: 'han';

  .mainM-l {
    padding: 29px 24px;
    box-sizing: border-box;
    transition: all 0.3s;
    background-color: #fff;
    border-radius: 8px;
    min-height: 176px;

    .m1T {
      width: 100%;
      color: #a0a2a3;
      font-size: 18px;
      margin-bottom: 25px;
    }

    .itembox {
      .item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-height: 78px;
        padding: 0 24px;
        box-sizing: border-box;
        border-radius: 3px;
        transition: all 0.3s;
        gap: 0px 15px;

        &:hover {
          cursor: pointer;
          border: 1px solid #409eff;
        }

        &:hover .span1 {
          color: #409eff;
        }

        .span0 {
          display: flex;
          align-items: center;

          .n {
            font-size: 26px;
            font-family: 'ys';
          }

          .t {
            font-size: 13px;
            margin-top: 5px;
            margin-left: 5px;
          }
        }
      }
    }
  }

  .mainM-r {
    display: flex;
    align-items: center;
    padding: 29px 24px;
    box-sizing: border-box;
    transition: all 0.3s;
    background-color: #fff;
    border-radius: 8px;
    min-height: 176px;

    .mainM-rl {
      width: 120px;
      height: 120px;
      object-fit: cover;
    }

    .mainM-rr {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
      height: 120px;
      margin-left: 20px;

      .t {
        color: #636566;
        font-size: 12px;
        line-height: 24px;
      }

      .btn {
        width: 94px;
      }
    }
  }
}
</style>
