<template>
  <div class="mainM grid grid-cols-1 md:grid-cols-3 gap-5">
    <div class="mainM-l md:col-span-2">
      <div class="m1T flex items-center gap-2">
        <Icon name="mdi:apps" class="text-xl text-purple-500" />
        <span>{{ $t('console_index.activatedProducts') }}</span>
      </div>
      <div class="itembox grid grid-cols-1 md:grid-cols-3">
        <div class="item" v-for="(item, index) in cardData" :key="index">
          <div
            class="li"
            @click="item1.h"
            :class="item1.close ? 'close' : ''"
            v-for="(item1, index1) in item.list"
            :key="index1"
          >
            <div class="l1">
              <Icon :name="item1.icon1" class="text-[32px]" />
            </div>
            <div class="l2">
              <div class="l2title">{{ item1.title }}</div>
              <div class="l2text">{{ item1.text }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mainM-r">
      <div class="flex items-center justify-between mb-5">
        <div class="m1T flex items-center gap-2 !mb-0">
          <Icon name="mdi:newspaper-variant" class="text-xl text-orange-500" />
          <span>{{ $t('console_index.newsNotices') }}</span>
        </div>
        <el-link class="view-all-link" type="primary">
          <Icon name="mdi:arrow-right" class="mr-1" />
          {{ $t('console_index.viewAll') }}
        </el-link>
      </div>

      <el-scrollbar class="ritembox" height="345px" v-loading="newsLoading" element-loading-text="加载新闻中...">
        <div class="rli" v-for="(item, index) in newsData" :key="index" @click="toNewsDetail(item)">
          <span class="span0"><Icon :name="item.icon" /></span>
          <div class="rli-content">
            <span class="span1">[{{ item.time }}]</span>
            <span class="span2">{{ item.t }}</span>
          </div>
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
const { t } = useI18n();
import { useDateFormat, useNow } from '@vueuse/core';
const { myPush } = useLocaleRouter();

// leftData
const isConfigEnabled = (configKey?: string) => {
  if (!configKey) return true;
  return String(useSysBaseConfig(configKey) ?? '').trim() === '1';
};

const rawCardData = [
  {
    list: [
      {
        icon1: 'mdi:cloud-upload',
        title: t('console_index.cloudServer'),
        text: t('console_index.cloudServerDesc'),
        switchKey: 'CLOUD_SERVER_PRODUCT_SWITCH',
        icon2: 'mdi:chevron-down',
        close: false,
        h: () => {
          myPush('/console/cloud-console');
        },
      },
      {
        icon1: 'mdi:server-security',
        title: t('console_index.dedicatedServer'),
        text: t('console_index.dedicatedServerDesc'),
        switchKey: 'INDEPENDENT_SERVER_PRODUCT_SWITCH',
        icon2: 'mdi:chevron-right',
        close: false,
        h: () => {
          myPush('/console/dedcloudServer');
        },
      },
      {
        icon1: 'mdi:domain',
        title: t('console_index.domainRegistration'),
        text: t('console_index.domainRegistrationDesc'),
        switchKey: 'DOMAIN_PRODUCT_SWITCH',
        icon2: 'mdi:chevron-right',
        close: false,
        h: () => {
          myPush('/console/domain');
        },
      },
    ],
  },
  {
    list: [
      {
        icon1: 'mdi:server-plus',
        title: t('console_index.managedServer'),
        text: t('console_index.managedServerDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
      {
        icon1: 'mdi:cloud-braces',
        title: t('console_index.virtualHost'),
        text: t('console_index.virtualHostDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
      {
        icon1: 'mdi:certificate',
        title: t('console_index.sslCertificate'),
        text: t('console_index.sslCertificateDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
    ],
  },
  {
    list: [
      {
        icon1: 'mdi:database-settings',
        title: t('console_index.cloudDatabase'),
        text: t('console_index.cloudDatabaseDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
      {
        icon1: 'mdi:shield-check',
        title: t('console_index.trademarkService'),
        text: t('console_index.trademarkServiceDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
      {
        icon1: 'mdi:chat-processing',
        title: t('console_index.smsService'),
        text: t('console_index.smsServiceDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
    ],
  },
];

const cardData = computed(() =>
  rawCardData
    .map((group) => ({
      ...group,
      list: group.list.filter((item: any) => isConfigEnabled(item.switchKey)),
    }))
    .filter((group) => group.list.length > 0),
);

// rightData
let newsData: any = ref([]);
let newsLoading = ref(true);

// 获取新闻列表数据
const initNewsData = async () => {
  newsLoading.value = true;
  try {
    const { data: res } = await useApiFetch('/news/noticePage', {
      params: {
        current: 1,
        size: 999999,
      },
    });
    if (res.code === 200) {
      console.log(res, '获取新闻列表数据');
      newsData.value = res.data.records.map((item: any) => {
        return {
          id: item.id,
          icon: 'hugeicons:news',
          time: useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss'),
          t: item.title,
        };
      });
    }
  } finally {
    newsLoading.value = false;
  }
};
initNewsData();

// 去往新闻详情页
const toNewsDetail = (item: any) => {
  console.log(item);
  myPush(`/newsDetail?id=${item.id}`);
};
</script>

<style lang="scss" scoped>
@mixin line-clamp($lines) {
  @if $lines == 1 {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  } @else {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: $lines;
    white-space: normal;
  }
}
.close {
  opacity: 0.5 !important;
  pointer-events: none !important;
  background-color: #f3f4f6 !important;
  color: #9ca3af;
  border: 1px solid #e5e7eb !important;
  &:hover {
    cursor: not-allowed !important;
  }
}
.mainM {
  font-family: 'han';

  .m1T {
    width: 100%;
    color: #1f2937;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 20px;
  }

  .mainM-l {
    padding: 24px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    background-color: #fff;
    border-radius: 12px;
    min-height: 345px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .itembox {
      .item {
        flex: 1;
        display: flex;
        flex-direction: column;

        .li {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 10px;
          width: 100%;
          min-height: 72px;
          padding: 0px 12px;
          box-sizing: border-box;
          border-radius: 8px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          margin-bottom: 8px;
          transition: all 0.3s ease;

          &:hover {
            cursor: pointer;
            border-color: #3b82f6;
            background: #eff6ff;
            transform: translateX(4px);
            box-shadow: 0 2px 8px rgba(59, 130, 246, 0.15);
          }

          &:hover .l2 .l2title {
            color: #3b82f6 !important;
          }

          .l1 {
            height: 40px;
            color: #3b82f6;
          }

          .l2 {
            display: flex;
            justify-content: center;
            flex-direction: column;
            gap: 4px 0;
            width: auto;
            flex: 1;
            min-width: 0;
            height: 50px;

            .l2title {
              font-size: 14px;
              @include line-clamp(1);
              color: #1f2937;
              font-weight: 600;
              transition: all 0.3s;
            }

            .l2text {
              font-size: 12px;
              @include line-clamp(1);
              color: #6b7280;
            }
          }
        }
      }
    }
  }

  .mainM-r {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 24px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    background-color: #fff;
    border-radius: 12px;
    max-height: 345px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .view-all-link {
      font-size: 13px;
      display: flex;
      align-items: center;
      transition: all 0.3s;
      flex-shrink: 0;
      white-space: nowrap;
      
      &:hover {
        transform: translateX(3px);
      }
    }

    .ritembox {
      display: flex;
      flex-direction: column;

      .rli {
        display: flex;
        align-items: flex-start;
        width: 100%;
        min-height: 48px;
        padding: 8px 12px;
        border-top: 1px solid #e5e7eb;
        font-size: 13px;
        border-radius: 6px;
        transition: all 0.3s ease;
        color: #4b5563;

        &:hover {
          cursor: pointer;
          background: #f9fafb;
          padding-left: 20px;
          color: #3b82f6;
        }

        .span0 {
          width: 20px;
          height: 20px;
          margin-right: 12px;
          margin-top: 2px;
          color: #3b82f6;
          flex-shrink: 0;
        }

        .rli-content {
          flex: 1;
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          line-height: 1.5;
        }

        .span1 {
          margin-right: 8px;
          color: #9ca3af;
          font-size: 12px;
          flex-shrink: 0;
        }

        .span2 {
          flex: 1;
          word-break: break-word;
        }
      }
    }
  }
}
</style>
