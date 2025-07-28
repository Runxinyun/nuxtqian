<template>
  <div>
    <!-- 多渠道不间断服务支撑 -->
    <section class="text-center flex flex-col gap-3 mb-16 md:mb-36">
      <h1 class="text-3xl md:text-4xl font-bold">多渠道不间断服务支撑</h1>
      <p class="text-base md:text-lg text-gray-600">我们致力于为客户提供稳定、高效、安全的云服务保障体系</p>

      <div class="mt-4">
        <div class="sustain-box1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div
            v-for="(item, index) in sustainData"
            :key="index"
            class="flex flex-col items-center p-5 rounded-lg gap-3 bg-white shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]"
          >
            <div class="flex justify-center items-center">
              <p class="text-[23px]">{{ item.title }}</p>
              <img class="w-[80px] h-[80px] object-cover" :src="item.img" alt="" />
            </div>
            <p class="text-sm">{{ item.text }}</p>
            <el-button v-if="item.btnText" class="max-w-[200px]" type="primary" round>{{ item.btnText }}</el-button>
          </div>
        </div>
      </div>
    </section>

    <!-- 推广流程 -->
    <section class="text-center flex flex-col gap-6 mb-16 md:mb-36">
      <h1 class="text-3xl md:text-4xl font-bold">免费备案</h1>
      <p class="text-base md:text-lg text-gray-600">
        在中华人民共和国境内提供互联网信息服务，应当依法履行备案手续，{{
          useSysBaseConfig('RUNXIN_SYS_NAME')
        }}可为您免费提供备案服务。
      </p>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div v-for="(step, index) in steps" :key="index" class="flex flex-col items-center space-y-4">
          <img :src="step.img" alt="" />
          <h3 class="font-semibold text-base flex items-center justify-center gap-2">
            <span class="rounded-full w-6 h-6 border border-black">{{ index + 1 }}</span
            >{{ step.title }}
          </h3>
        </div>
      </div>
    </section>

    <!-- 无忧退款 -->
    <section class="text-center flex flex-col gap-6 mb-16 md:mb-36">
      <h1 class="text-3xl md:text-4xl font-bold">无忧退款</h1>
      <p class="text-base md:text-lg text-gray-600">
        如果您购买{{
          useSysBaseConfig('RUNXIN_SYS_NAME')
        }}产品后有任何退订需求，您可以随时在官网产品中心提交工单发起退订申请。
      </p>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div v-for="(step, index) in steps2" :key="index" class="flex flex-col items-center space-y-4">
          <img :src="step.img" alt="" />
          <h3 class="font-semibold text-base flex items-center justify-center gap-2">
            <span class="rounded-full w-6 h-6 border border-black">{{ index + 1 }}</span
            >{{ step.title }}
          </h3>
        </div>
      </div>
    </section>

    <!-- 期待您的声音 -->
    <section class="text-center flex flex-col gap-6">
      <h1 class="text-3xl md:text-4xl font-bold">期待您的声音</h1>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-40">
        <div
          v-for="(item, index) in steps3"
          class="relative flex flex-col justify-start items-start p-6 rounded-lg gap-3 bg-white shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]"
        >
          <h1 class="text-2xl">{{ item.title }}</h1>
          <p class="text-left text-sm">
            {{ item.text }}
          </p>
          <el-button round class="max-w-[200px]" type="primary">{{ item.btnText }}</el-button>
          <img class="absolute bottom-[2px] right-[5px] w-[80px] h-[80px]" :src="item.img" alt="" />
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

// 多渠道不间断服务支撑数据
const sustainData = ref([
  {
    img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-1.png',
    title: '自助文档',
    text: '全面贴心的使用文档 触手可及的云产品使用指导服务',
    btnText: '立即查看',
  },
  {
    img: '	https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-2.png',
    title: '技术工单',
    text: '7×24小时服务提供使用指导、故障排查等技术支持',
    btnText: '立即提交',
  },
  {
    img: '	https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-3.png',
    title: '热线电话',
    text: '为您提供专业的1V1精准、高效的售后服务支持。',
    btnText: '',
  },
  {
    img: '	https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-4.png',
    title: '在线客服',
    text: '工作日 09：00-18：00资深顾问为您定制最佳解决方案',
    btnText: '立即咨询',
  },
]);

const steps = computed(() => {
  return [
    {
      title: '填写备案信息',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ApplyFiling.png',
    },
    {
      title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}审核`,
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png',
    },
    {
      title: '省管局审核',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png',
    },
    {
      title: '备案成功',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingSuccessfully.png',
    },
  ];
});
const steps2 = computed(() => {
  return [
    {
      title: '提交工单',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ApplyFiling.png',
    },
    {
      title: '人工审核确认',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png',
    },
    {
      title: '生成退订订单',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png',
    },
    {
      title: '收到退款',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingSuccessfully.png',
    },
  ];
});

const steps3 = computed(() => {
  return [
    {
      title: '意见建议',
      text: `您在使用${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}的产品和服务时，如果对我们的售前售后服务、产品功能操作、系统稳定性等有任何建议或不满，请随时反馈给我们，我们将努力为您带来更好的使用体验。`,
      btnText: '我要建议',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ApplyFiling.png',
    },
    {
      title: '服务投诉',
      text: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}欢迎您对我们的产品与服务进行监督，如果您发现世外云计算员工存在任何不合理、不正当行为，请告知我们，我们将及时核实并处理，确保公开透明、公平公正。`,
      btnText: '我要投诉',
      img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ServiceComplaints.png',
    },
  ];
});
</script>

<style lang="scss" scoped></style>
