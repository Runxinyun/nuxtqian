<template>
  <el-skeleton
    :rows="5"
    class="p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full"
    loading
    v-if="isPending"
    animated
  />
  <section v-else class="os-select p-6 bg-white rounded-xl shadow-sm">
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择操作系统</h2>
    <div class="os-container mt-5">
      <el-divider content-position="left">操作系统</el-divider>
      <!-- 系统类型选择 -->
      <div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]">
        <el-button
          v-for="(osType, index) in osTypes"
          :key="index"
          @click="setActive(index, osTypes, 'os')"
          :class="[
            osType.active ? 'isactive' : '',
            'min-h-[39px]',
            'os-type-btn flex items-center gap-3 px-6 py-3 border border-[#e2e8f0] bg-white text-[#64748b] rounded-lg transition-all',
          ]"
          :plain="true"
        >
          <span class="flex items-center gap-x-1">
            <Icon :name="osType.icon" alt="" class="os-type-icon w-6 h-6" />
            <span>{{ osType.name }}</span>
          </span>
        </el-button>
      </div>
      <!-- 系统版本选择 -->

      <el-divider content-position="left">操作系统版本</el-divider>
      <div class="os-versions grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="(version, index) in osVersions"
          :key="index"
          @click="setActive(index, osVersions, 'version')"
          :class="[
            version.active ? 'isactive' : '',
            'version-card flex items-center gap-4 p-4 border border-[#e2e8f0] bg-white rounded-lg cursor-pointer transition-all',
            'hover:-translate-y-0.5 hover:border-[#0066ff] hover:shadow-md',
          ]"
        >
          <Icon :name="getIcon" alt="" class="version-icon w-9 h-9" />
          <div class="version-info flex flex-col gap-1">
            <span class="version-name text-sm font-medium text-[#1e293b]">{{ version.name }}</span>
            <span class="version-arch text-xs text-[#64748b]">{{ version.arch }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 登录方式选择 -->
  <!-- <section class="login-select p-6 bg-white rounded-xl shadow-sm">
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">登录方式</h2>
    <div class="login-container mt-6">
      <div class="login-row flex flex-col md:flex-row gap-10">
        <div class="row-label min-w-[80px] text-sm text-[#475569] font-medium pt-6">密码设置</div>
        <div class="login-content flex-1">
          <div
            class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#e2e8f0]/80 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#0066ff]/10"
          >
            <div class="password-header flex items-center gap-3 mb-3">
              <div class="status-dot w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]"></div>
              <span class="status-text text-sm font-medium text-[#1e293b]">已启用自动生成密码</span>
            </div>
            <div
              class="password-desc relative pl-5 text-sm text-[#64748b] before:content-[''] before:absolute before:left-0.5 before:top-2 before:w-0.5 before:h-[calc(100%-1rem)] before:bg-gradient-to-b before:from-[#0066ff] before:to-[rgba(0,102,255,0.1)] before:rounded"
            >
              系统将生成符合安全标准的强密码，并通过站内信发送
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> -->

  <GenaratePwd />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import GenaratePwd from './genarate-pwd.vue';
import { useTimeoutFn } from '@vueuse/core';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const serverBuy = serverBuyStore();
const { isPending, start, stop } = useTimeoutFn(() => {
  /* ... */
}, 1000);
// 图标映射
const iconMap: any = {
  windows: 'devicon:windows8', // Windows
  macos: 'logos:apple', // macOS
  ubuntu: 'logos:ubuntu', // Ubuntu
  debian: 'logos:debian', // Debian
  fedora: 'logos:fedora', // Fedora
  redhat: 'logos:redhat', // Red Hat
  centos: 'logos:centos-icon', // CentOS
  arch: 'logos:archlinux', // Arch Linux
  android: 'devicon:android', // Android
  ios: 'logos:apple', // iOS
  chromeos: 'simple-icons:googlechrome', // Chrome OS
  opensuse: 'logos:opensuse', // openSUSE
  manjaro: 'logos:manjaro', // Manjaro
  linuxmint: 'logos:linux-mint', // Linux Mint
  kali: 'simple-icons:kalilinux', // Kali Linux
  alpine: 'simple-icons:alpinelinux', // Alpine Linux
  oraclelinux: 'logos:oracle', // Oracle Linux
  raspbian: 'logos:raspberry-pi', // Raspbian
  solaris: 'logos:solarwinds', // Solaris (尝试使用 logos 库中的 sun 图标)
  freebsd: 'logos:freebsd', // FreeBSD
};
// 操作系统选择数据
const osTypes: any = ref([]);

const osVersions: any = ref([]);
const setActive = async (selectedIndex: number, arr: any, type: string) => {
  console.log(type);
  if (type === 'os') {
    osTypes.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      serverBuy.userServerConf.os = item.name;
    });
    await getOsVersion(osTypes.value[selectedIndex].id);
    if (osVersions.value.length !== 0) {
      osVersions.value[0].active = true;
    }
    console.log(osTypes.value, 'MM');
    serverBuy.collectConfig.systemVersionId = osTypes.value[selectedIndex].id;
    serverBuy.userServerConf.os = osTypes.value[selectedIndex].name;

    console.log(serverBuy.userServerConf, 'zxzxzx');
  } else {
    osVersions.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      serverBuy.userServerConf.version = item.name;

      serverBuy.collectConfig.systemClassId = osVersions.value[selectedIndex].id;
      serverBuy.userServerConf.version = osVersions.value[selectedIndex].name;
    });
  }
};
// 初始化操作系统数据
const getOsPage = async () => {
  const { data: res } = await useApiFetch('/member/os/class/page', {
    params: {
      current: 1,
      size: 999999,
    },
  });
  if (res.code === 200) {
    if (res.data.records.length === 0) {
      osTypes.value = [];
    } else {
      osTypes.value = res.data.records.map((item: any) => {
        return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
      });
      console.log(osTypes.value, 'osTypes.value');
    }
  }
};

// 根据操作系统获取操作系统版本数据
const getOsVersion = async (id: string) => {
  const { data: res } = await useApiFetch('/member/os/version/page', {
    params: {
      osClassId: id,
      current: 1,
      size: 999999,
      availableId: serverBuy.collectConfig.availableId,
    },
  });
  if (res.code === 200) {
    console.log(res, 'UUUUUUUUUUUUUUUUUUUUUUUUUUUUUU');
    if (res.data.records.length === 0) {
      osVersions.value = [];
    } else {
      osVersions.value = res.data.records.map((item: any) => {
        return { name: item.osName, active: false, id: item.id };
      });
    }
  }
};

// 计算版图标
const getIcon = computed(() => {
  if (osTypes.value.length !== 0) {
    const rs = osTypes.value.find((item: any) => item.active);
    console.log(rs);
    return rs?.icon;
  } else {
    return '';
  }
});

// 初始化数据
const init = async () => {
  await getOsPage();

  if (osTypes.value.length !== 0) {
    osTypes.value[0].active = true;
    // 选择操作系统
    osTypes.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.systemVersionId = item.id;
        serverBuy.userServerConf.os = item.name;
      }
    });
    await getOsVersion(osTypes.value[0].id);
    if (osVersions.value.length !== 0) {
      osVersions.value[0].active = true;
      // 选择操作系统版本
      console.log('选择操作系统版本KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK', osVersions.value);
      // 选择操作系统
      osVersions.value.forEach((item: any) => {
        if (item.active) {
          serverBuy.collectConfig.systemClassId = item.id;
          serverBuy.userServerConf.version = item.name;
        }
      });
    } else {
      osVersions.value = [];
    }
  }
};
watch(
  () => osVersions.value,
  () => {
    // 选择操作系统
    osVersions.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.systemClassId = item.id;
        serverBuy.userServerConf.version = item.name;
        console.log('PPPPPPPPPPPPPPPPPPPPPPPPPP');
      }
    });
  },
  { deep: true }
);

watchEffect(() => {
  init();
});
</script>

<style lang="scss" scoped>
.isactive {
  border: 1px solid var(--el-color-primary-light-5);
  background: #f0f7ff;
  color: var(--el-color-primary);
}

:deep(.el-button + .el-button) {
  margin-left: 0;
}
</style>
