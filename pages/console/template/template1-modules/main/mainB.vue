<template>
  <div class="mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5">
    <div class="mainM-l">
      <div class="m1T">{{ $t('console_index.activatedProducts') }}</div>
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
            <!-- <div class="l3"><my-svg :name="item1.icon2" /></div> -->
          </div>
        </div>
      </div>
    </div>
    <div class="mainM-r">
      <div class="m1T">{{ $t('console_index.newsNotices') }}</div>
      <el-link class="position">{{ $t('console_index.viewAll') }}</el-link>

      <el-scrollbar class="ritembox" height="345px">
        <el-skeleton
          :rows="5"
          class="p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6"
          loading
          v-if="newsData.length <= 0"
          animated
        />
        <div v-else class="rli" v-for="(item, index) in newsData" :key="index" @click="toNewsDetail(item)">
          <span class="span0"> <Icon :name="item.icon" /></span>

          <span class="span1">[{{ item.time }}]</span>{{ item.t }}
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const { t } = useI18n();
import { useDateFormat, useNow } from '@vueuse/core';
const { myPush } = useLocaleRouter();

// leftData
let cardData = ref([
  {
    list: [
      {
        icon1: 'mdi:cloud-upload',
        title: t('console_index.cloudServer'),
        text: t('console_index.cloudServerDesc'),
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
        icon2: 'mdi:chevron-right',
        close: false,
        h: () => {
          myPush('/console/dedcloudServer');
        },
      },
      {
        icon1: 'mdi:cloud-braces',
        title: t('console_index.virtualHost'),
        text: t('console_index.virtualHostDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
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
        icon1: 'mdi:certificate',
        title: t('console_index.sslCertificate'),
        text: t('console_index.sslCertificateDesc'),
        icon2: 'mdi:chevron-right',
        close: true,
        h: () => {},
      },
      {
        icon1: 'mdi:domain',
        title: t('console_index.domainRegistration'),
        text: t('console_index.domainRegistrationDesc'),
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
]);
// 卡片点击事件
// const cardClick = (item) => {
//   if (item.title == '云服务器') {
//     router.push({ name: 'serverManage' })
//   }
// }

// rightData
let newsData: any = ref([]);

// 获取新闻列表数据
const initNewsData = async () => {
  const { data: res } = await useApiFetch('/member/news/noticePage', {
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
};
initNewsData();

// 去往新闻详情页
const toNewsDetail = (item: any) => {
  console.log(item);
  // myPush(`newsDetail?id=${item.id}`);
  myPush(`/newsDetail?id=${item.id}`);
};
</script>

<style lang="scss" scoped>
@mixin line-clamp($lines) {
  @if $lines == 1 {
    // 单行文本截断
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  } @else {
    // 多行文本截断
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: $lines;
    white-space: normal;
  }
}
.close {
  opacity: 0.5 !important; /* 不透明度减少表示不可用 */
  pointer-events: none !important; /* 禁用所有交互 */
  background-color: #cccccc !important; /* 灰色背景，表示禁用 */
  color: #666666; /* 文本颜色变淡 */
  border: 1px solid #999999 !important; /* 边框颜色变淡 */
  &:hover {
    cursor: not-allowed !important;
  }
}
.mainM {
  font-family: 'han';

  .m1T {
    width: 100%;
    color: #a0a2a3;
    font-size: 18px;
    margin-bottom: 35px;
  }

  .mainM-l {
    // display: grid;
    // grid-template-columns: repeat(3, 1fr);
    padding: 29px 24px;
    box-sizing: border-box;
    transition: all 0.3s;
    background-color: #fff;
    border-radius: 8px;
    min-height: 345px;

    .itembox {
      .item {
        flex: 1;
        display: flex;
        flex-direction: column;

        .li {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 72px;
          padding: 0px 10px;
          box-sizing: border-box;
          border-radius: 3px;

          &:hover {
            cursor: pointer;
            border: 1px solid #409eff;
          }

          &:hover .l3 {
            opacity: 1;
          }

          &:hover .l2 .l2title {
            color: #409eff !important;
          }

          .l1 {
            height: 40px;
          }

          .l2 {
            display: flex;
            justify-content: center;
            flex-direction: column;
            gap: 5px 0;
            width: 160px;
            height: 50px;

            .l2title {
              font-size: 14px;
              @include line-clamp(1); // 或者其他行数，例如 3
              color: #000;
              transition: all 0.3s;
            }

            .l2text {
              font-size: 12px;
              @include line-clamp(1); // 或者其他行数，例如 3
            }
          }

          .l3 {
            opacity: 0;
            width: 30px;
            height: 30px;
            transition: all 0.3s;
          }
        }
      }
    }
  }

  .mainM-r {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 29px 24px;
    box-sizing: border-box;
    transition: all 0.3s;
    background-color: #fff;
    border-radius: 8px;
    max-height: 345px;

    .position {
      position: absolute;
      top: 29px;
      right: 24px;
      font-size: 12px;
    }

    .ritembox {
      display: flex;
      flex-direction: column;

      .rli {
        display: flex;
        align-items: center;
        width: 100%;
        min-height: 48px;
        border-top: 2px dashed var(--el-border-color);
        font-size: 12px;
        border-radius: 3px;
        transition: all 0.5s;

        &:hover {
          cursor: pointer;
          padding-left: 20px;
          box-sizing: border-box;
        }

        .span0 {
          width: 20px;
          height: 20px;
          margin-right: 25px;
        }

        .span1 {
          margin-right: 5px;
        }
      }
    }
  }
}
</style>
