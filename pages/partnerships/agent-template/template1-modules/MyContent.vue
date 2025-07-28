<template>
  <div class="bg-white text-gray-800 space-y-16">
    <!-- 合作优势 -->
    <section>
      <h2 class="text-xl md:text-4xl font-semibold text-center mb-10">推广优势</h2>

      <div class="flex gap-5 flex-col xl:flex-row">
        <!-- 左侧：优势卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 flex-[5]">
          <div
            v-for="(adv, idx) in advantages"
            :key="idx"
            class="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
          >
            <div class="text-primary text-4xl mb-4">
              <icon :name="adv.icon" />
            </div>
            <h3 class="text-lg font-bold mb-2">{{ adv.title }}</h3>
            <p class="text-sm text-gray-600">{{ adv.desc }}</p>
          </div>
        </div>

        <!-- 右侧：图 + 定位文字 -->
        <div class="relative flex-[1.5] rounded-lg overflow-hidden max-h-[500px]">
          <img class="w-full h-full object-cover" src="@/assets/img/advantage-bg.png" alt="稳定收益" />
          <div class="absolute inset-0 flex flex-col justify-center items-center text-primary-500 text-center px-6">
            <h3 class="text-2xl font-bold mb-2">加入我们，轻松赢取稳定收益</h3>
            <p class="text-sm max-w-md">我们提供全方位支持，分享成功、实现梦想、共赢未来！</p>
          </div>
        </div>
      </div>
    </section>

    <section class="">
      <h2 class="text-xl md:text-4xl font-semibold text-center mb-10 text-gray-800">代理支持</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(group, index) in supportList"
          :key="index"
          class="bg-white rounded-xl shadow-md p-6 flex flex-col gap-3 hover:shadow-lg transition"
        >
          <h3 class="text-lg font-bold text-primary">{{ group.title }}</h3>
          <ul class="list-disc pl-4 text-sm text-gray-700 space-y-1">
            <li v-for="(item, i) in group.items" :key="i">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 加入条件pc -->
    <section class="hidden md:block">
      <h2 class="text-xl md:text-4xl font-semibold text-center mb-10">加入条件</h2>
      <div class="relative h-[200px] md:h-[500px] flex justify-end">
        <img class="w-[100%] h-full absolute top-0 left-0" src="@/assets/img/dnawoihdaio.png" alt="" />
        <div class="w-[100%] md:w-[50%] flex flex-col gap-5 md:gap-24 py-8 text-black">
          <h1
            style="
              background-image: url('https://www.shiwaiyun.net/web/shiwais1/assets/img/agent/JoinConditions01.png');
              background-repeat: no-repeat;
              background-size: 100% 100%;
            "
            class="flex-1 object-cover flex items-center justify-center"
          >
            公司规模 <br />
            公司成立时间满1年，注册资金100万元及以上
          </h1>
          <h1
            style="
              background-image: url('https://www.shiwaiyun.net/web/shiwais1/assets/img/agent/JoinConditions02.png');
              background-repeat: no-repeat;
              background-size: 100% 100%;
            "
            class="flex-1 object-cover flex items-center justify-start px-6"
          >
            人员规模 <br />
            公司人员5人以上，至少拥有1名销售人员、1名售前支撑人员
          </h1>
          <h1
            style="
              background-image: url('https://www.shiwaiyun.net/web/shiwais1/assets/img/agent/JoinConditions03.png');
              background-repeat: no-repeat;
              background-size: 100% 100%;
            "
            class="flex-1 object-cover flex items-center justify-center"
          >
            服务能力 <br />
            拥有成熟的客户运营体系和售后服务体系
          </h1>
        </div>
      </div>
    </section>
    <!-- 加入条件移动 -->
    <section class="bg-white block md:hidden">
      <h2 class="text-xl md:text-4xl font-semibold text-center mb-10">加入条件</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="relative bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl p-6 text-gray-800 shadow-md">
          <h3 class="text-lg font-bold mb-2">公司规模</h3>
          <p class="text-sm text-gray-700 leading-relaxed">公司成立时间满 1 年，注册资金 100 万元及以上。</p>
        </div>

        <div class="relative bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl p-6 text-gray-800 shadow-md">
          <h3 class="text-lg font-bold mb-2">人员规模</h3>
          <p class="text-sm text-gray-700 leading-relaxed">
            公司人员 5 人以上，至少拥有 1 名销售人员、1 名售前支撑人员。
          </p>
        </div>

        <div class="relative bg-gradient-to-br from-teal-100 to-teal-50 rounded-xl p-6 text-gray-800 shadow-md">
          <h3 class="text-lg font-bold mb-2">服务能力</h3>
          <p class="text-sm text-gray-700 leading-relaxed">拥有成熟的客户运营体系和售后服务体系。</p>
        </div>
      </div>
    </section>

    <!-- 推广流程 -->
    <section>
      <h2 class="text-xl md:text-4xl font-semibold text-center mb-10">推广流程</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div v-for="(step, index) in steps" :key="index" class="flex flex-col items-center space-y-4">
          <div class="w-16 h-16 flex items-center justify-center bg-primary text-white rounded-full text-2xl">
            {{ index + 1 }}
          </div>
          <h3 class="font-semibold text-base">{{ step.title }}</h3>
          <p class="text-sm text-gray-600">{{ step.desc }}</p>
          <button
            class="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            {{ step.btnText }}
          </button>
        </div>
      </div>
    </section>

    <!-- 常见问题 -->
    <section>
      <h2 class="text-xl md:text-4xl font-semibold text-center mb-10">常见问题</h2>
      <el-collapse accordion class="px-4">
        <el-collapse-item v-for="(item, index) in faqs" :key="index" :title="item.question" class="text-gray-700">
          <div class="text-sm leading-7 text-gray-600">
            {{ item.answer }}
          </div>
        </el-collapse-item>
      </el-collapse>
    </section>
  </div>
</template>

<script setup>
const advantages = computed(() => {
  return [
    {
      icon: 'mdi:cash-multiple',
      title: '丰富的产品资源',
      desc: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}拥有一套专业的云产品服务体系，融合开放的数字化连接能力，与合作伙伴互联共赢，共建云上新未来。`,
    },
    {
      icon: 'mdi:account-group',
      title: '专业的技术支撑',
      desc: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}拥有资深的开发团队与专业的售前售后技术支撑团队，为您定制技术 与运营培训课程，全面提升合作伙伴市场拓展能力。`,
    },
    {
      icon: 'mdi:chart-line',
      title: '高额的专属优惠',
      desc: `无提现门槛，支持多种提现方式，7x24h随时可提取账户奖励金，充分尊重您的每一份推广成果。`,
    },
    {
      icon: 'mdi:hand-coin',
      title: '高效的售后服务',
      desc: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}为代理伙伴提供1V1渠道支撑以及7x24h专业售后支持，并提供API接口与WHMCS模块，方便代理伙伴对接系统。`,
    },
  ];
});

const steps = computed(() => {
  return [
    {
      title: '注册账号',
      desc: `注册${useSysBaseConfig('RUNXIN_SYS_NAME')}账号并完成个人实名认证`,
      btnText: '立即加入',
    },
    {
      title: '提交申请',
      desc: '如实填写代理申请资料，并提交审核',
      btnText: '立即申请',
    },
    {
      title: '资质审核',
      desc: '通过资质审核，并签署代理合作协议',
      btnText: '查看进度',
    },
    {
      title: '开始营业',
      desc: '接入业务平台并开始营业',
      btnText: '业务平台',
    },
  ];
});

const faqs = computed(() => {
  return [
    {
      question: '如何进行代理合作？',
      answer: `①注册${useSysBaseConfig('RUNXIN_SYS_NAME')}账号，并完成实名认证；
②在代理合作页面点击“立即申请”提交申请资料；
③通过资质审核后，与${useSysBaseConfig('RUNXIN_SYS_NAME')}签署合作协议；
④获得云产品并开始营业。`,
    },
    {
      question: '代理资质有什么要求？',
      answer: `①具备正规企业资质；
②具备专职服务团队，至少拥有1名销售人员、1名售前支撑人员；
③认可${useSysBaseConfig('RUNXIN_SYS_NAME')}产品并愿意合作。`,
    },
    {
      question: '哪些产品可代理？',
      answer: '云服务器、物理裸机、服务器托管、机柜租用全系列产品均可代理。',
    },
    {
      question: '代理合作可优惠多少？',
      answer: '5-7折优惠。我们将根据代理伙伴的采购量和渠道能力给予不同折扣。',
    },
  ];
});

const supportList = [
  {
    title: '培训支持',
    items: ['全面的线上视频培训资料', '面对面销售/技术培训课程', '高端客户定制化培训'],
  },
  {
    title: '市场支持',
    items: ['市场推广活动', '联合品牌宣传与推广', '官网展示与宣传'],
  },
  {
    title: '销售支持',
    items: ['重点产品使用支持', '营销案例支持', '专项销售激励'],
  },
  {
    title: '技术支持',
    items: ['开发工具包', '产品API接口', '定制化项目技术支撑'],
  },
];
</script>
