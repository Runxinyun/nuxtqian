<template>
  <div class="mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5">
    <div class="mainM-l">
      <div class="m1T flex items-center gap-2">
        <Icon name="mdi:clipboard-list" class="text-xl text-red-500" />
        <span>{{ $t('console_index.todoList') }}</span>
      </div>
      <div class="itembox grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="item" v-for="(item, index) in cardData" :key="index">
          <span class="span0">
            <div class="n" :style="{ color: item.color }">
              <count-to :startVal="0" :endVal="item.n" :decimals="0" :duration="5000"></count-to>
            </div>
            <div class="t" :style="{ color: item.color }">个</div>
          </span>

          <div class="text-[13px] text-[#6b7280] transition-all flex items-center gap-x-2">
            <Icon :name="item.icon" class="text-[18px]" />
            <span class="text-nowrap">{{ item.t }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="mainM-r">
      <img class="mainM-rl" src="@/assets/svg/code.svg" alt="" />
      <div class="mainM-rr">
        <div class="t h-[70px] md:h-auto overflow-hidden text-ellipsis md:overflow-visible">
          {{ $t('console_index.noDownloadSlogan') }}
        </div>
        <el-button class="btn" type="primary" plain>
          <Icon name="mdi:lightbulb-on" class="mr-1" />
          {{ $t('console_index.suggest') }}
        </el-button>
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
    padding: 24px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    background-color: #fff;
    border-radius: 12px;
    min-height: 176px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .m1T {
      width: 100%;
      color: #1f2937;
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 20px;
    }

    .itembox {
      .item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-height: 78px;
        padding: 0 20px;
        box-sizing: border-box;
        border-radius: 8px;
        transition: all 0.3s ease;
        gap: 0px 15px;
        background: #f9fafb;
        border: 1px solid #e5e7eb;

        &:hover {
          cursor: pointer;
          border-color: #3b82f6;
          background: #eff6ff;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
        }

        &:hover .span1 {
          color: #3b82f6;
        }

        .span0 {
          display: flex;
          align-items: center;

          .n {
            font-size: 28px;
            font-family: 'ys';
            font-weight: 700;
          }

          .t {
            font-size: 14px;
            margin-top: 5px;
            margin-left: 5px;
            font-weight: 500;
          }
        }
      }
    }
  }

  .mainM-r {
    display: flex;
    align-items: center;
    padding: 24px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    background-color: #fff;
    border-radius: 12px;
    min-height: 176px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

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
        color: #4b5563;
        font-size: 13px;
        line-height: 22px;
      }

      .btn {
        width: auto;
        display: flex;
        align-items: center;
        font-weight: 500;
      }
    }
  }
}
</style>
