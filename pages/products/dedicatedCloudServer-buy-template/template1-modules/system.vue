<template>
  <section class="os-select p-6 bg-white rounded-xl shadow-sm">
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择操作系统</h2>
    <div class="os-container mt-5">
      <el-divider content-position="left">操作系统</el-divider>
      <div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]">
        <el-button
          v-for="(osType, index) in independent.osTypes"
          :key="index"
          @click="setActive(index, independent.osTypes, 'os')"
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

      <el-divider content-position="left">操作系统版本</el-divider>
      <div class="os-versions grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="(version, index) in independent.osVersions"
          :key="index"
          @click="setActive(index, independent.osVersions, 'version')"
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
import { ref, computed, watchEffect, watch } from 'vue';
import { independentStore } from '@/store/modules/independent/index';
import GenaratePwd from '@/pages/products/cloud-server-buy-template/template1-modules/genarate-pwd.vue';

const independent = independentStore();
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
  if (type === 'os') {
    console.log('根据操作系统类型获取操作系统版本数据');
    const firstActiveId = independent.selectGroups[1].options.find((item) => item.active === true)?.id;
    console.log(firstActiveId, 'activeIds666666');
    getOsVersion(arr[selectedIndex].id, firstActiveId);
  } else {
    // const firstActiveId = independent.selectGroups[1].options.find((item) => item.active === true)?.id;

    console.log('选择操作系统版本');
    console.log(independent.osVersions, 'CCCCCCCCCCCCCCCCCCCCCCCC');

    // getOsVersion(arr[selectedIndex].id, firstActiveId);
  }
  // 选中当前项目
  arr.forEach((item: any, index: any) => {
    item.active = index === selectedIndex;
  });
};

const getIcon = computed(() => {
  const activeType = independent.osTypes.find((item: any) => item.active);
  return activeType?.icon || '';
});

// 初始化操作系统
const init = async () => {
  const { data: res } = await useApiFetch(`/member/independent/os/class/osTypeList`, {
    params: { current: 1, size: 999 },
  });
  if (res.code === 200) {
    console.log(res, '初始化操作系统');
    if (res.data.length === 0) {
      independent.osTypes = [];
    } else {
      independent.osTypes = res.data.map((item: any, index: number) => {
        if (index === 0) {
          if (independent.selectGroups[1].options.length > 0) {
            const firstActiveId = independent.selectGroups[1].options.find((item) => item.active === true)?.id;

            getOsVersion(item.id, firstActiveId);
            return { name: item.osClassName, icon: iconMap[item.osClassName], active: true, id: item.id };
          }
        } else {
          return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
        }
      });
    }
  }
};

watch(
  () => independent.selectGroups[1].options,
  (newValue) => {
    if (newValue.length > 0) {
      init();
    }
  },
  { immediate: true }
);

// 根据操作系统类型获取操作系统版本
const getOsVersion = async (id: string, lineId: string) => {
  // { id: '1-1', name: 'Windows Server 2019', arch: 'x64', active: false },

  const { data: res } = await useApiFetch(`/member/independent/os/version/osList/${id}/${lineId}`);
  if (res.code === 200) {
    console.log(res, '初始化操作系统版本8888888888888888', res.data);
    if (res.data.length === 0) {
      independent.osVersions = [];
    } else {
      independent.osVersions = res.data.map((item: any, index: number) => {
        if (index === 0) {
          return { name: item.osName, active: true, id: item.id };
        } else {
          return { name: item.osName, active: false, id: item.id };
        }
      });
      console.log(independent.osVersions, 'CCCCCCCCCCCCCCCCCCCCCCCC');
    }
  }
};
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
