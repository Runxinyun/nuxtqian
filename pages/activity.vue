<template>
  <Header />
  <main class="promo-page body pt-[60px] xl:pt-[67.8px]">
    <section class="promo-wrap">
      <div class="promo-hero">
        <div>
          <span class="promo-hero__eyebrow">LIMITED OFFER</span>
          <h1>2026年限时活动专场</h1>
          <p>数量有限，售完即止。先领券再下单，适用产品和订单类型以优惠券规则为准。</p>
          <div class="promo-hero__features">
            <div class="promo-feature-card">
              <Icon name="mdi:ticket-percent-outline" class="promo-feature-card__icon" />
              领券优惠
            </div>
            <div class="promo-feature-card">
              <Icon name="mdi:shield-check-outline" class="promo-feature-card__icon" />
              新购 / 升级 / 续费
            </div>
            <div class="promo-feature-card">
              <Icon name="mdi:headphones" class="promo-feature-card__icon" />
              数量有限，先到先得
            </div>
          </div>
        </div>
        <div class="promo-hero__visual" aria-hidden="true">
          <div class="promo-ticket promo-ticket--main">
            <span>COUPON</span>
            <strong>限时福利</strong>
            <em>先领券 · 再下单</em>
          </div>
          <div class="promo-ticket promo-ticket--sub">
            <span>DISCOUNT</span>
            <strong>专属优惠</strong>
          </div>
        </div>
      </div>

      <div class="promo-toolbar">
        <div>
          <h1>可领取优惠券</h1>
          <p>领取后可在符合规则的订单中使用。</p>
        </div>
        <el-button class="promo-refresh" :loading="loading" @click="fetchCoupons">刷新活动</el-button>
      </div>

      <div v-loading="loading" class="promo-grid">
        <article v-for="coupon in coupons" :key="coupon.templateId" class="promo-card">
          <div class="promo-card__head">
            <div>
              <div class="promo-type-badge">{{ getCouponTypeName(coupon.couponType) }}</div>
              <h2>{{ coupon.couponName || '优惠券活动' }}</h2>
              <p v-if="coupon.couponDescription">{{ coupon.couponDescription }}</p>
            </div>
            <span class="promo-ribbon">{{ getRibbonText(coupon) }}</span>
          </div>

          <div class="promo-specs">
            <div v-for="item in getCouponFeatureItems(coupon)" :key="item.label">
              <strong>{{ item.value }}</strong>
              <span>{{ item.label }}</span>
            </div>
          </div>

          <div class="promo-rule">
            <span>适用产品</span>
            <strong>{{ getApplyProductTypesText(coupon.applyProductTypes) }}</strong>
          </div>

          <div class="promo-rule promo-rule--order">
            <span>订单类型</span>
            <strong>{{ getApplyOrderTypesText(coupon.applyOrderTypes) }}</strong>
          </div>

          <div class="promo-rule promo-rule--link">
            <span>适用线路</span>
            <button v-if="hasApplicableLines(coupon)" type="button" @click="openLineDialog(coupon)">点击查看</button>
            <strong v-else>全部线路</strong>
          </div>

          <div class="promo-validity">
            <span>有效期</span>
            <strong>{{ formatDate(coupon.startTime) }} 至 {{ formatDate(coupon.endTime) }}</strong>
          </div>

          <div class="promo-actions">
            <span v-if="coupon.claimed" class="promo-claimed">
              <Icon name="mdi:check-circle" class="h-4 w-4" />
              已领取
            </span>
            <span v-else class="promo-tip">登录后领取到您的账户</span>
            <el-button
              type="primary"
              class="promo-buy-btn"
              :disabled="coupon.claimed || isSoldOut(coupon)"
              :loading="claimingTemplateId === coupon.templateId"
              @click="claimCoupon(coupon)"
            >
              {{ getClaimButtonText(coupon) }}
            </el-button>
          </div>
        </article>

        <el-empty v-if="!loading && coupons.length === 0" description="暂无可领取优惠券" />
      </div>

      <div v-if="total > pageSize" class="promo-pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          background
          layout="total, prev, pager, next"
          :total="total"
          @current-change="fetchCoupons"
        />
      </div>
    </section>

    <el-dialog v-model="lineDialogVisible" title="适用线路" width="520px" append-to-body class="promo-line-dialog">
      <div class="line-dialog">
        <div class="line-dialog__summary">
          {{ selectedLineCoupon?.couponName || '优惠券' }}
        </div>
        <div class="line-dialog__group" v-if="selectedLineCoupon?.applyCloudLineNames">
          <h3>云服务器线路</h3>
          <div>
            <span
              v-for="name in splitLineNames(selectedLineCoupon.applyCloudLineNames)"
              :key="`dialog-cloud-${selectedLineCoupon.templateId}-${name}`"
            >
              {{ name }}
            </span>
          </div>
        </div>
        <div class="line-dialog__group" v-if="selectedLineCoupon?.applyIndependentLineNames">
          <h3>独立服务器线路</h3>
          <div>
            <span
              v-for="name in splitLineNames(selectedLineCoupon.applyIndependentLineNames)"
              :key="`dialog-independent-${selectedLineCoupon.templateId}-${name}`"
            >
              {{ name }}
            </span>
          </div>
        </div>
      </div>
    </el-dialog>
    <Footer />
  </main>
</template>

<script setup lang="ts">
type CouponTemplateClaimResult = {
  templateId: string;
  couponName?: string;
  couponDescription?: string;
  couponType?: number;
  thresholdAmount?: number;
  reduceAmount?: number;
  discountRate?: number;
  maxDiscountAmount?: number;
  applyProductTypes?: string;
  applyCloudLineIds?: string;
  applyCloudLineNames?: string;
  applyIndependentLineIds?: string;
  applyIndependentLineNames?: string;
  applyOrderTypes?: string;
  startTime?: string;
  endTime?: string;
  remainingClaimCount?: number;
  claimed?: boolean;
  sortCode?: number;
};

type ApiResponse<T = unknown> = {
  code?: number;
  msg?: string;
  data?: T;
};

type PageResult<T> = {
  records?: T[];
  total?: number;
  current?: number;
  size?: number;
};

const token = useCookie('token');
const { myPush } = useLocaleRouter();
const coupons = ref<CouponTemplateClaimResult[]>([]);
const loading = ref(false);
const claimingTemplateId = ref('');
const currentPage = ref(1);
const pageSize = ref(6);
const total = ref(0);
const currencyUnit = computed(() => useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元');
const lineDialogVisible = ref(false);
const selectedLineCoupon = ref<CouponTemplateClaimResult | null>(null);

const formatAmount = (value?: number | string) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const formatMoney = (value?: number | string) => `${formatAmount(value)}${currencyUnit.value}`;

const formatDate = (value?: string) => {
  if (!value) return '-';
  return useDateFormat(value, 'YYYY-MM-DD').value || '-';
};

const getCouponTypeName = (couponType?: number) => {
  const map: Record<number, string> = {
    1: '固定金额券',
    2: '折扣券',
    3: '满减券',
  };
  return map[Number(couponType)] || '优惠券';
};

const getCouponValueText = (coupon: CouponTemplateClaimResult) => {
  if (Number(coupon.couponType) === 2) {
    const rate = Number(coupon.discountRate ?? 0);
    if (!rate) return '折扣优惠';
    return `${rate <= 1 ? rate * 10 : rate}折`;
  }

  const amount = Number(coupon.reduceAmount ?? 0);
  if (amount > 0) return formatMoney(amount);
  return '专属优惠';
};

const getCouponFeatureItems = (coupon: CouponTemplateClaimResult) => {
  const couponType = Number(coupon.couponType);
  if (couponType === 2) {
    return [
      {
        label: '折扣',
        value: getCouponValueText(coupon),
      },
      {
        label: '封顶优惠',
        value: Number(coupon.maxDiscountAmount ?? 0) > 0 ? formatMoney(coupon.maxDiscountAmount) : '不限',
      },
    ];
  }

  if (couponType === 3) {
    return [
      {
        label: '满减优惠',
        value: `满${formatMoney(coupon.thresholdAmount)}减${formatMoney(coupon.reduceAmount)}`,
      },
    ];
  }

  return [
    {
      label: '可抵扣金额',
      value: formatMoney(coupon.reduceAmount),
    },
  ];
};

const getThresholdText = (value?: number) => {
  const threshold = Number(value ?? 0);
  return threshold > 0 ? `满 ${formatMoney(threshold)} 可用` : '无门槛';
};

const getRemainingText = (value?: number) => {
  const remaining = Number(value ?? -1);
  if (remaining === -1) return '不限量';
  return `${Math.max(remaining, 0)} 张`;
};

const getApplyProductTypesText = (value?: string) => {
  const map: Record<string, string> = {
    '1': '云服务器',
    '2': '独立服务器',
    '3': '域名',
    '4': 'DNS云解析',
  };
  const labels = String(value || '')
    .split(',')
    .map((item) => map[item.trim()])
    .filter(Boolean);
  return labels.length ? labels.join('、') : '全部产品';
};

const getApplyOrderTypesText = (value?: string) => {
  const map: Record<string, string> = {
    '1': '新购',
    '2': '升级',
    '3': '续费',
  };
  const labels = String(value || '')
    .split(',')
    .map((item) => map[item.trim()])
    .filter(Boolean);
  return labels.length ? labels.join('、') : '全部订单';
};

const splitLineNames = (value?: string) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const hasApplicableLines = (coupon: CouponTemplateClaimResult) =>
  splitLineNames(coupon.applyCloudLineNames).length > 0 || splitLineNames(coupon.applyIndependentLineNames).length > 0;

const openLineDialog = (coupon: CouponTemplateClaimResult) => {
  selectedLineCoupon.value = coupon;
  lineDialogVisible.value = true;
};

const isSoldOut = (coupon: CouponTemplateClaimResult) => Number(coupon.remainingClaimCount ?? -1) === 0;

const getClaimButtonText = (coupon: CouponTemplateClaimResult) => {
  if (coupon.claimed) return '已领取';
  if (isSoldOut(coupon)) return '已领完';
  return '立即领取';
};

const getRibbonText = (coupon: CouponTemplateClaimResult) => {
  if (coupon.claimed) return '已领取';
  if (isSoldOut(coupon)) return '已抢完';
  return Number(coupon.remainingClaimCount ?? -1) === -1 ? '限时领取' : `剩余${coupon.remainingClaimCount}张`;
};

const normalizeCouponList = (data?: CouponTemplateClaimResult[] | PageResult<CouponTemplateClaimResult>) => {
  if (Array.isArray(data)) {
    total.value = data.length;
    return data;
  }
  total.value = Number(data?.total ?? 0);
  return Array.isArray(data?.records) ? data.records : [];
};

const fetchCoupons = async () => {
  loading.value = true;
  try {
    const { data: res } = await useApiFetch<
      ApiResponse<CouponTemplateClaimResult[] | PageResult<CouponTemplateClaimResult>>
    >('/marketing/coupon/claimable-list', {
      method: 'GET',
      params: {
        current: currentPage.value,
        size: pageSize.value,
      },
      silentErrorMessage: true,
    });
    if (res?.code === 200) {
      coupons.value = normalizeCouponList(res.data).sort((a, b) => Number(a.sortCode ?? 0) - Number(b.sortCode ?? 0));
      return;
    }
    total.value = 0;
    window.$message?.error(res?.msg || '获取优惠券失败');
  } finally {
    loading.value = false;
  }
};

const claimCoupon = async (coupon: CouponTemplateClaimResult) => {
  if (!token.value) {
    window.$message?.warning('领取优惠券需要先登录');
    await myPush('/login');
    return;
  }
  if (!coupon.templateId || coupon.claimed || isSoldOut(coupon)) return;

  claimingTemplateId.value = coupon.templateId;
  try {
    const { data: res } = await useApiFetch<ApiResponse>('/marketing/coupon/claim', {
      method: 'POST',
      params: {
        templateId: coupon.templateId,
      },
    });

    if (res?.code === 200) {
      window.$message?.success(res.msg || '领取成功');
      await fetchCoupons();
      return;
    }
    window.$message?.error(res?.msg || '领取失败');
  } finally {
    claimingTemplateId.value = '';
  }
};

onMounted(() => {
  fetchCoupons();
});

useHead({
  title: '优惠活动 - 云产品优惠券领取',
  meta: [
    {
      name: 'description',
      content: '官方活动中心，领取云服务器、独立服务器、域名与 DNS 云解析优惠券。',
    },
    {
      name: 'keywords',
      content: '云服务器优惠券, 优惠活动, 云产品活动, 领取优惠券',
    },
  ],
});
</script>

<style scoped>
.activity-page {
  min-height: 100vh;
  background:
    radial-gradient(circle at 12% 8%, rgba(59, 130, 246, 0.16), transparent 28%),
    linear-gradient(180deg, #f8fbff 0%, #ffffff 45%, #f8fafc 100%);
}

.activity-hero {
  position: relative;
  overflow: hidden;
  min-height: 430px;
  padding: 96px 24px 86px;
  color: #0f172a;
}

.activity-hero__content {
  position: relative;
  z-index: 1;
  max-width: 1120px;
  margin: 0 auto;
}

.activity-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  color: #1d4ed8;
  background: rgba(219, 234, 254, 0.9);
  font-size: 13px;
  font-weight: 700;
}

.activity-hero h1 {
  max-width: 720px;
  margin-top: 22px;
  font-size: clamp(36px, 5vw, 64px);
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.activity-hero p {
  max-width: 620px;
  margin-top: 18px;
  color: #475569;
  font-size: 18px;
  line-height: 1.8;
}

.activity-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.activity-hero__primary,
.activity-hero__secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 150px;
  height: 46px;
  padding: 0 22px;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
}

.activity-hero__primary {
  color: #fff;
  background: linear-gradient(135deg, #2563eb 0%, #0b5cff 55%, #0284c7 100%);
  box-shadow: 0 18px 38px rgba(37, 99, 235, 0.28);
}

.activity-hero__secondary {
  color: #1e293b;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(148, 163, 184, 0.32);
}

.activity-hero__bg {
  position: absolute;
  border-radius: 999px;
  filter: blur(4px);
}

.activity-hero__bg--left {
  width: 260px;
  height: 260px;
  left: -80px;
  top: 70px;
  background: rgba(37, 99, 235, 0.12);
}

.activity-hero__bg--right {
  width: 420px;
  height: 420px;
  right: -120px;
  top: 30px;
  background: rgba(14, 165, 233, 0.14);
}

.activity-benefits,
.activity-coupons {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.activity-benefits {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: -54px;
  position: relative;
  z-index: 2;
}

.activity-benefit-card {
  display: flex;
  gap: 14px;
  padding: 22px;
  border: 1px solid rgba(226, 232, 240, 0.92);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.06);
}

.activity-benefit-card h2 {
  font-size: 16px;
  font-weight: 800;
  color: #0f172a;
}

.activity-benefit-card p {
  margin-top: 6px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.7;
}

.activity-coupons {
  padding: 68px 0 86px;
}

.activity-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.activity-section-kicker {
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.activity-section-head h2 {
  margin-top: 8px;
  font-size: 30px;
  font-weight: 800;
  color: #0f172a;
}

.activity-section-head p {
  margin-top: 8px;
  color: #64748b;
}

.activity-coupon-grid {
  min-height: 240px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.activity-pagination {
  display: flex;
  justify-content: center;
  margin-top: 28px;
}

.activity-coupon-card {
  position: relative;
  overflow: hidden;
  padding: 24px;
  border: 1px solid rgba(226, 232, 240, 0.95);
  border-radius: 26px;
  background: #fff;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.06);
}

.activity-coupon-card::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 6px;
  background: linear-gradient(180deg, #2563eb, #06b6d4);
}

.activity-coupon-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}

.activity-coupon-card__label {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 999px;
  color: #1d4ed8;
  background: #eff6ff;
  font-size: 12px;
  font-weight: 700;
}

.activity-coupon-card h3 {
  margin-top: 12px;
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
}

.activity-coupon-card p {
  margin-top: 8px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.7;
}

.activity-coupon-card__value {
  flex-shrink: 0;
  color: #ef4444;
  font-size: 34px;
  font-weight: 900;
  line-height: 1;
}

.activity-coupon-card__meta,
.activity-coupon-card__lines {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.activity-coupon-card__meta span,
.activity-coupon-card__lines span {
  padding: 6px 10px;
  border-radius: 999px;
  color: #475569;
  background: #f8fafc;
  font-size: 12px;
}

.activity-coupon-card__lines {
  margin-top: 10px;
}

.activity-coupon-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px dashed #dbe3ef;
}

.activity-coupon-card__claimed,
.activity-coupon-card__tip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-size: 13px;
}

.activity-coupon-card__claimed {
  color: #16a34a;
  font-weight: 700;
}

@media (max-width: 960px) {
  .activity-benefits,
  .activity-coupon-grid {
    grid-template-columns: 1fr;
  }

  .activity-section-head {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .activity-hero {
    padding: 72px 18px 78px;
  }

  .activity-coupon-card__top,
  .activity-coupon-card__footer {
    flex-direction: column;
    align-items: flex-start;
  }
}

.promo-page {
  min-height: 100vh;
  background: #f4f6f9;
}

.promo-wrap {
  width: 100%;
  margin: 0;
  padding: 0 0 56px;
}

.promo-hero {
  min-height: 158px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 30px max(16px, calc((100% - 1280px) / 2 + 16px));
  margin: 0;
  color: #0f172a;
  background:
    radial-gradient(circle at 88% 18%, rgba(37, 99, 235, 0.14), transparent 26%),
    linear-gradient(135deg, #ffffff 0%, #f8fbff 46%, #eef5ff 100%);
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.06);
}

.promo-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  color: #1d4ed8;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.promo-hero h1 {
  margin-top: 12px;
  font-size: 34px;
  line-height: 1.2;
  font-weight: 800;
}

.promo-hero p {
  max-width: 620px;
  margin-top: 10px;
  color: #64748b;
  font-size: 14px;
}

.promo-hero__features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 16px;
}

.promo-feature-card {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-width: 168px;
  height: 48px;
  padding: 0 16px;
  color: #334155;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid #dbe3ef;
  border-radius: 12px;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.04);
  font-size: 14px;
  font-weight: 500;
}

.promo-feature-card__icon {
  width: 18px;
  height: 18px;
  flex: none;
  color: #0b5cff;
}

.promo-hero__visual {
  position: relative;
  width: 280px;
  height: 120px;
  flex-shrink: 0;
  margin-left: auto;
}

.promo-ticket {
  position: absolute;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #1d4ed8;
  background:
    radial-gradient(circle at 0 50%, transparent 0 8px, rgba(255, 255, 255, 0.92) 9px),
    radial-gradient(circle at 100% 50%, transparent 0 8px, rgba(255, 255, 255, 0.92) 9px),
    linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(239, 246, 255, 0.92));
  border: 1px solid #bfdbfe;
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.1);
}

.promo-ticket span {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #60a5fa;
}

.promo-ticket strong {
  margin-top: 5px;
  font-size: 22px;
  line-height: 1.1;
  color: #1e40af;
}

.promo-ticket em {
  margin-top: 7px;
  color: #64748b;
  font-size: 12px;
  font-style: normal;
}

.promo-ticket--main {
  right: 0;
  top: 0;
  width: 210px;
  height: 96px;
  padding: 0 26px;
  z-index: 2;
}

.promo-ticket--sub {
  left: 0;
  bottom: 0;
  width: 156px;
  height: 70px;
  padding: 0 18px;
  opacity: 0.78;
}

.promo-ticket--sub strong {
  font-size: 16px;
}

.promo-toolbar {
  width: min(1280px, calc(100% - 32px));
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin: 28px auto 18px;
}

.promo-toolbar h1 {
  font-size: 22px;
  font-weight: 700;
  color: #1f2937;
}

.promo-toolbar p {
  margin-top: 5px;
  color: #6b7280;
  font-size: 13px;
}

.promo-refresh {
  border-radius: 2px !important;
  border-color: #2563eb !important;
  color: #2563eb !important;
}

.promo-grid {
  width: min(1280px, calc(100% - 32px));
  margin: 0 auto;
  min-height: 260px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 360px));
  justify-content: flex-start;
  gap: 20px;
}

.promo-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.promo-card__head {
  height: 106px;
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 16px 14px;
  background: linear-gradient(180deg, #f2f2f2 0%, #e9e9e9 100%);
  overflow: hidden;
}

.promo-card__head h2 {
  margin-top: 8px;
  color: #111827;
  font-size: 16px;
  line-height: 1.35;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.promo-card__head p {
  margin-top: 8px;
  color: #6b7280;
  font-size: 12px;
  line-height: 1.6;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.promo-ribbon {
  flex-shrink: 0;
  height: 24px;
  display: inline-flex;
  align-items: center;
  padding: 0 8px;
  color: #fff;
  background: linear-gradient(135deg, #2563eb, #0b5cff);
  font-size: 12px;
  font-weight: 700;
}

.promo-type-badge {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 9px;
  color: #1d4ed8;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 700;
}

.promo-specs {
  min-height: 88px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0;
  padding: 16px 16px 14px;
  background: #fff;
  border-bottom: 1px solid #eef0f3;
  align-items: center;
}

.promo-specs div {
  min-width: 0;
  text-align: center;
}

.promo-specs strong {
  display: block;
  overflow: hidden;
  color: #0b5cff;
  font-size: 24px;
  font-weight: 500;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.promo-specs span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 22px;
  margin-top: 4px;
  padding: 0 8px;
  color: #64748b;
  background: #f8fafc;
  border-radius: 999px;
  font-size: 12px;
}

.promo-select {
  height: 34px;
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 12px 18px 0;
  padding: 0 10px;
  color: #6b7280;
  background: #fff;
  border: 1px solid #d9dee8;
  font-size: 12px;
}

.promo-select em {
  min-width: 0;
  overflow: hidden;
  color: #374151;
  font-style: normal;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.promo-rule,
.promo-lines,
.promo-validity {
  min-height: 44px;
  margin: 10px 16px 0;
  padding: 9px 11px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.promo-rule,
.promo-validity {
  display: flex;
  align-items: center;
  gap: 10px;
}

.promo-rule span,
.promo-lines > span,
.promo-validity span {
  flex-shrink: 0;
  color: #64748b;
  font-size: 12px;
}

.promo-rule strong,
.promo-validity strong {
  min-width: 0;
  overflow: hidden;
  color: #1f2937;
  font-size: 12px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.promo-rule--link {
  justify-content: space-between;
}

.promo-rule--link button {
  color: #0b5cff;
  background: transparent;
  border: 0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.promo-rule--link button:hover {
  text-decoration: underline;
}

.promo-lines {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 10px;
}

.promo-lines div {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.promo-lines em {
  overflow: hidden;
  color: #334155;
  font-size: 12px;
  font-style: normal;
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.promo-lines {
  display: block;
}

.promo-lines__title {
  color: #64748b;
  font-size: 12px;
  margin-bottom: 8px;
}

.promo-lines__group {
  display: grid;
  grid-template-columns: 74px 1fr;
  gap: 8px;
  align-items: flex-start;
}

.promo-lines__group + .promo-lines__group {
  margin-top: 8px;
}

.promo-lines__group > span {
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: #1f4f82;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
}

.promo-lines__names {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.promo-lines__names em {
  max-width: 100%;
  min-height: 24px;
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  color: #334155;
  background: #fff;
  border: 1px solid #d7dee9;
  border-radius: 2px;
  font-size: 12px;
  line-height: 1.35;
  white-space: normal;
  word-break: break-all;
}

.promo-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding: 0 16px 16px;
}

.promo-tip,
.promo-claimed {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #6b7280;
  font-size: 12px;
}

.promo-claimed {
  color: #16a34a;
  font-weight: 700;
}

.promo-buy-btn {
  flex: 1;
  height: 36px;
  margin-left: 8px;
  border: 0 !important;
  border-radius: 0 !important;
  background: linear-gradient(135deg, #2563eb, #0b5cff) !important;
  color: #fff !important;
  font-size: 13px;
}

.promo-buy-btn.is-disabled {
  background: #cbd5e1 !important;
}

.promo-pagination {
  display: flex;
  justify-content: center;
  width: min(1280px, calc(100% - 32px));
  margin: 30px auto 0;
}

.line-dialog {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.line-dialog__summary {
  padding: 10px 12px;
  color: #334155;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}

.line-dialog__group h3 {
  margin-bottom: 10px;
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
}

.line-dialog__group div {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.line-dialog__group span {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 10px;
  color: #334155;
  background: #fff;
  border: 1px solid #d7dee9;
  border-radius: 4px;
  font-size: 12px;
  word-break: break-all;
}

@media (max-width: 1180px) {
  .promo-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 360px));
  }
}

@media (max-width: 760px) {
  .promo-hero {
    align-items: flex-start;
    flex-direction: column;
    padding: 24px 20px;
  }

  .promo-hero h1 {
    font-size: 28px;
  }

  .promo-hero__visual {
    display: none;
  }

  .promo-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .promo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
