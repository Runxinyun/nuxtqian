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
          <img class="w-full h-full object-cover" src="@/assets/img/PromotionalBackground.png" alt="赢35%返现奖励" />
          <div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6">
            <h3 class="text-2xl font-bold mb-2">赢35%返现奖励</h3>
            <el-button size="large" round type="warning">提现</el-button>
          </div>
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
      title: '高转化率',
      desc: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}拥有多样化的云服务产品并具备超高性价比，充分满足不同用户的算力需求，为您带来超高转化率与下单率。`,
    },
    {
      icon: 'mdi:account-group',
      title: '返利范围广',
      desc: '不论新用户首购还是老用户续费，无论正常购买还是使用代金券优惠，只要通过您的推广链接下单均可获得返现奖励。',
    },
    {
      icon: 'mdi:chart-line',
      title: '提现限制少',
      desc: '不论新用户首购还是老用户续费，无论正常购买还是使用代金券优惠，只要通过您的推广链接下单均可获得返现奖励。',
    },
    {
      icon: 'mdi:hand-coin',
      title: '平台扶持',
      desc: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}将为您提供丰富的推广渠道与推广素材，助力您快速将私域流量转化为关联客户。`,
    },
  ];
});

const steps = computed(() => {
  return [
    {
      title: '分享链接',
      desc: `注册${useSysBaseConfig('RUNXIN_SYS_NAME')}账号并完成个人实名认证`,
      btnText: '立即加入',
    },
    {
      title: '申请加入',
      desc: '复制推广链接，并将链接分享给目标群体',
      btnText: '获取链接',
    },
    {
      title: '客户下单',
      desc: `客户通过推广链接登录${useSysBaseConfig('RUNXIN_SYS_NAME')}，并下单支付`,
      btnText: '查看客户',
    },
    {
      title: '领取奖励',
      desc: '系统根据关联客户订单自动返现',
      btnText: '查看奖励',
    },
  ];
});

const faqs = computed(() => {
  return [
    {
      question: '如何参与推广奖励？',
      answer: `您只需注册${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}账号，完成实名认证后申请成为推广合伙人，即可获取专属推广链接，通过分享链接带来下单，即可享受返现奖励。`,
    },
    {
      question: '企业用户可以参与推广奖励吗？',
      answer: '当然可以，无论是个人用户还是企业用户均可申请参与推广计划，我们也为企业用户提供定制化的推广支持方案。',
    },
    {
      question: '哪些产品可以获得推广奖励？',
      answer: `目前${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}提供的云服务器、GPU 算力、裸金属服务器、CDN 等主流产品均支持推广奖励，具体产品范围请以推广后台公示为准。`,
    },
    {
      question: '返现比例是多少？',
      answer: '返现比例最高可达订单金额的 35%，具体比例会根据产品类别和订单类型有所浮动，详情可参考推广政策说明。',
    },
    {
      question: '推广奖励怎么计算？',
      answer:
        '每当有用户通过您的推广链接下单成功并完成支付，系统会自动记录该订单，并按推广政策计算相应返现金额，您可实时查看数据。',
    },
    {
      question: '推广奖励需多久生效可提取？',
      answer:
        '通常在客户订单支付完成后的 1~2 个工作日内完成确认，确认无退款后即可进入可提取状态，支持支付宝或银行卡提现。',
    },
  ];
});
</script>
