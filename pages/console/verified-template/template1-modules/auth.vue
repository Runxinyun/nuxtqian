<template>
  <div class="bg-white min-h-full">
    <!-- 顶部说明区 -->
    <div class="bg-blue-50 border border-blue-200 rounded px-5 py-3 mb-5 text-xs text-blue-700 leading-6">
      <p>① 根据我国2016年11月7日全国人民代表大会常务委员会通过的《中华人民共和国网络安全法》规定，用户不得提供虚假身份信息的，网络运营者不得为其提供相关服务。</p>
      <p>② 为了符合国家法律法规，以及不影响您参与优惠活动，请您先完成认证。</p>
      <p>③ 我公司为正规IDC企业，实名认证信息会被工作管理统一管理，请放心填写。</p>
      <p>④ 您首创账户可用免费实名认证1次，超过后每次1元，人实名会自动核验。</p>
    </div>

    <!-- 步骤条（仅未认证时显示） -->
    <div v-if="authStatus === 'none'" class="mb-6">
      <div class="flex items-center">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold">1</div>
          <span class="text-sm font-medium text-blue-500">选择认证类型</span>
        </div>
        <div class="flex-1 h-px bg-gray-200 mx-3"></div>
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-gray-200 text-gray-400 text-xs flex items-center justify-center font-bold">2</div>
          <span class="text-sm text-gray-400">提交认证资料</span>
        </div>
        <div class="flex-1 h-px bg-gray-200 mx-3"></div>
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-gray-200 text-gray-400 text-xs flex items-center justify-center font-bold">3</div>
          <span class="text-sm text-gray-400">手机码认证</span>
        </div>
        <div class="flex-1 h-px bg-gray-200 mx-3"></div>
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-gray-200 text-gray-400 text-xs flex items-center justify-center font-bold">4</div>
          <span class="text-sm text-gray-400">实名认证结果</span>
        </div>
      </div>
    </div>

    <!-- 未认证：个人/企业两列卡片 -->
    <div v-if="authStatus === 'none'" class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <!-- 个人认证卡片 -->
      <div class="border border-gray-200 rounded bg-white p-6">
        <h3 class="text-base font-semibold text-gray-800 mb-4">个人认证</h3>
        <div class="flex items-start gap-4 mb-6">
          <div class="flex-shrink-0 w-16 h-16 flex items-end justify-center">
            <Icon name="mdi:account-tie" class="w-14 h-14 text-blue-300" />
          </div>
          <div class="space-y-2 text-sm text-gray-600">
            <p>适应于个人用户</p>
            <p>在线认证、无需等待</p>
            <p>通过支付宝或微信进行人脸核身验证</p>
          </div>
        </div>
        <el-button type="primary" size="default" @click="toPersonal" class="!text-sm">
          立即个人实名认证
        </el-button>
      </div>

      <!-- 企业认证卡片 -->
      <div class="border border-gray-200 rounded bg-white p-6">
        <h3 class="text-base font-semibold text-gray-800 mb-4">企业认证</h3>
        <div class="flex items-start gap-4 mb-6">
          <div class="relative flex-shrink-0">
            <Icon name="mdi:office-building" class="w-14 h-14 text-gray-300" />
            <div class="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
              <span class="text-white text-xs font-bold">企</span>
            </div>
          </div>
          <div class="space-y-2 text-sm text-gray-600">
            <p>适应于合作商家、企业用户</p>
            <p>提交认证，需要3个工作日内审核</p>
            <p>需完成对公验证，非直接法人需提交授权书</p>
          </div>
        </div>
        <el-button size="default" class="!text-sm !text-blue-500 !border-blue-300 hover:!bg-blue-50" @click="toEnterprise">
          请先完成个人实名认证
        </el-button>
      </div>
    </div>

    <!-- 个人/企业认证完成后显示 -->
    <div v-else-if="authStatus === 'personal' || authStatus === 'enterprise'">
      <!-- 步骤条（第4步高亮） -->
      <div class="mb-8">
        <div class="flex items-center">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-blue-200 text-blue-400 text-xs flex items-center justify-center font-bold">1</div>
            <span class="text-sm text-blue-300">选择认证类型</span>
          </div>
          <div class="flex-1 h-px bg-blue-200 mx-3"></div>
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-blue-200 text-blue-400 text-xs flex items-center justify-center font-bold">2</div>
            <span class="text-sm text-blue-300">提交认证资料</span>
          </div>
          <div class="flex-1 h-px bg-blue-200 mx-3"></div>
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-blue-200 text-blue-400 text-xs flex items-center justify-center font-bold">3</div>
            <span class="text-sm text-blue-300">手机码认证</span>
          </div>
          <div class="flex-1 h-px bg-blue-500 mx-3"></div>
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold">4</div>
            <span class="text-sm font-medium text-blue-500">实名认证结果</span>
          </div>
        </div>
      </div>

      <!-- 成功提示 -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center gap-2">
          <Icon name="mdi:check-circle" class="w-6 h-6 text-green-500" />
          <span class="text-xl font-bold text-gray-800">恭喜，您已成功通过实名认证！</span>
        </div>
      </div>

      <!-- 认证信息卡片 -->
      <div class="flex items-center justify-center">
        <div class="flex items-center gap-6">
          <!-- 身份证图标 -->
          <div class="w-24 border-2 border-blue-400 rounded-lg flex items-center justify-center bg-blue-50 p-2">
            <Icon name="mdi:card-account-details" class="w-16 h-12 text-blue-400" />
          </div>
          <!-- 信息文字 -->
          <div class="space-y-2 text-sm text-gray-700">
            <p>真实姓名：{{ home.userInfo?.name }}</p>
            <p>证件号码：{{ maskIdCard(home.userInfo?.idCard) }}</p>
            <p>手机号码：{{ home.userInfo?.phone }}</p>
          </div>
        </div>
      </div>

      <!-- 个人认证完成后，显示前往企业认证入口 -->
      <div v-if="authStatus === 'personal'" class="flex justify-center mt-8">
        <el-button type="primary" size="default" @click="toEnterprise">
          <Icon name="mdi:office-building" class="w-4 h-4 mr-1" />
          {{ $t('auth.to_enterprise_auth') }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { homeStore } from '@/store/modules/home';
import { loginStore } from '@/store/modules/login/index';
import { safeSettingStore } from '@/store/modules/safesetting/safesetting';

const setting = safeSettingStore();
const { myPush } = useLocaleRouter();
const login = loginStore();
const home = homeStore();
login.getUserInfo();

const authStatus = computed(() => {
  if (setting.isRealName === '0') return 'none';
  if (setting.isRealName === '1') return 'personal';
  return 'enterprise';
});

const toPersonal = () => myPush('/console/personal');
const toEnterprise = () => myPush('/console/enterprise');

const maskIdCard = (id?: string) => {
  if (!id) return '—';
  return id.replace(/^(.{3})(.*)(.{4})$/, (_, a, b, c) => a + '*'.repeat(b.length) + c);
};
</script>
