<template>
  <el-skeleton
    :rows="5"
    class="p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full"
    loading
    v-if="isPending"
    animated
  />
  <section v-else class="os-select p-6 bg-white rounded-xl shadow-sm" id="os-selectx2">
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择操作系统</h2>
    <div class="os-container mt-5" v-if="serverBuy.lineDetail">
      <el-divider content-position="left">操作系统</el-divider>
      <!-- 系统类型选择 -->
      <div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]">
        <el-button
          v-for="(osType, index) in serverBuy.osTypes"
          :key="index"
          @click="setActive(index, serverBuy.osTypes, 'os')"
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
          v-for="(version, index) in serverBuy.osVersions"
          :key="index"
          @click="setActive(index, serverBuy.osVersions, 'version')"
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

  <GenaratePwd />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import GenaratePwd from './genarate-pwd.vue';
import { useTimeoutFn } from '@vueuse/core';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import { upCpuStore } from '@/store/modules/update/cpu';

const serverBuy = serverBuyStore();
const upCpu = upCpuStore();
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

const setActive = async (selectedIndex: number, arr: any, type: string) => {
  // 选中当前项目
  arr.forEach((item: any, index: any) => {
    item.active = index === selectedIndex;
  });

  if (type === 'os') {
    await getOsVersion(serverBuy.osTypes[selectedIndex].id);
    // if (serverBuy.osVersions.length !== 0) {
    //   serverBuy.osVersions[0].active = true;
    //   console.log(serverBuy.osTypes, 'MM');
    //   serverBuy.collectConfig.systemVersionId = serverBuy.osTypes[selectedIndex].id;
    //   serverBuy.userServerConf.os = serverBuy.osTypes[selectedIndex].name;
    // } else {
    //   serverBuy.collectConfig.systemVersionId = null;
    //   serverBuy.osVersions.forEach((item: any) => {
    //     item.active = false;
    //     console.log(item.active);
    //   });
    // }

    // console.log(serverBuy.userServerConf, 'zxzxzx');
  }
  // else {
  //   if (serverBuy.osVersions.length !== 0) {
  //     serverBuy.osVersions.forEach((item: any, index: any) => {
  //       item.active = index === selectedIndex;
  //       serverBuy.userServerConf.version = item.name;

  //       serverBuy.collectConfig.systemClassId = serverBuy.osVersions[selectedIndex].id;
  //       serverBuy.userServerConf.version = serverBuy.osVersions[selectedIndex].name;
  //     });
  //   } else {
  //     serverBuy.collectConfig.systemClassId = null;
  //     serverBuy.osTypes.forEach((item: any) => {
  //       item.active = false;
  //       console.log(item.active);
  //     });
  //   }
  // }
};
// 初始化操作系统数据
const getOsPage = async () => {
  serverBuy.osTypes = [];
  serverBuy.osVersions = [];

  const { data: res } = await useApiFetch('/member/os/class/page', {
    params: {
      current: 1,
      size: 999999,
    },
  });
  if (res.code === 200) {
    if (res.data.records.length === 0) {
      serverBuy.osTypes = [];
    } else {
      serverBuy.osTypes = res.data.records.map((item: any) => {
        return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
      });
      console.log(serverBuy.osTypes, 'serverBuy.osTypes');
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
      serverBuy.osVersions = [];
    } else {
      serverBuy.osVersions = res.data.records.map((item: any, index: number) => {
        if (index === 0) {
          return { name: item.osName, active: true, id: item.id };
        } else {
          return { name: item.osName, active: false, id: item.id };
        }
      });
    }
  }
};

// 计算版图标
const getIcon = computed(() => {
  if (serverBuy.osTypes.length !== 0) {
    const rs = serverBuy.osTypes.find((item: any) => item.active);
    console.log(rs, '计算版图标');
    if (rs) {
      console.log(rs);
      return rs?.icon;
    } else {
      return '';
    }
  } else {
    return '';
  }
});
getOsPage();

watch(
  () => serverBuy.osVersions,
  () => {
    // 选择操作系统
    serverBuy.osVersions.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.systemClassId = item.id;
        serverBuy.userServerConf.version = item.name;
        console.log('PPPPPPPPPPPPPPPPPPPPPPPPPP');
      }
    });
  },
  { deep: true }
);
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
