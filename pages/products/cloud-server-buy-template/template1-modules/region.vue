<template>
  <section 
    class="region-select p-6 bg-white rounded-xl shadow-sm" 
    v-loading="loading" 
    element-loading-text="加载区域数据中..." 
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择区域</h2>
    <!-- {{ serverBuy.collectConfig }} -->

    <!-- 地域选择 -->
    <div class="select-group mb-6">
      <div class="select-options flex flex-col md:flex-row gap-4">
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">地域：</div>
        <div class="option-items grid grid-cols-2 md:grid-cols-8 gap-3 w-full">
          <div
            v-for="(region, index) in regions"
            :key="index"
            @click="setActive(index, regions, 'region')"
            :class="[
              region.active ? 'isactive' : '',
              'select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            <div class="item-content flex items-center gap-3">
              <div class="item-main flex items-center gap-3 flex-1">
                <div class="item-info w-full flex flex-col gap-1 justify-center items-center">
                  <span class="item-name w-full text-center text-sm font-medium text-[#1e293b]">{{ region.name }}</span>
                  <span v-if="region.tag" class="item-tag px-2 py-1 text-xs text-white bg-[#0066ff] rounded">{{
                    region.tag
                  }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 可用区选择 -->
    <div class="select-group mb-6" v-if="zones.length !== 0">
      <div class="select-options flex flex-col md:flex-row gap-4">
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">可用区：</div>
        <div class="grid grid-cols-2 md:grid-cols-8 gap-3 w-full">
          <div
            v-for="(zone, index) in zones"
            :key="index"
            @click="setActive(index, zones, 'zone')"
            :class="[
              zone.active ? 'isactive' : '',
              'select-item flex-1  p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            <div class="item-content">
              <div class="item-main">
                <div class="item-info flex flex-col gap-1 justify-center items-center w-full">
                  <span class="item-name text-sm font-medium text-[#1e293b]">{{ zone.name }}</span>
                  <!-- <span class="item-desc text-xs text-[#64748b]">{{ zone.desc }}</span> -->
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 线路选择 -->
    <div class="select-group mb-6" v-if="lines.length !== 0">
      <div class="select-options flex flex-col md:flex-row gap-4">
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">线路：</div>
        <div class="grid grid-cols-2 md:grid-cols-8 gap-3 w-full">
          <div
            v-for="(line, index) in lines"
            :key="index"
            @click="setActive(index, lines, 'line')"
            :class="[
              line.active ? 'isactive' : '',
              'select-item flex-1  p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            <div class="item-content">
              <div class="item-main">
                <div class="item-info flex flex-col gap-1 justify-center items-center w-full">
                  <span class="item-name text-sm font-medium text-[#1e293b]">{{ line.name }}</span>
                  <span class="item-desc text-xs text-[#64748b]">{{ line.desc }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useDateFormat, useNow } from '@vueuse/core';
import { serverBuyStore } from '@/store/modules/server-buy/index';
const serverBuy = serverBuyStore();

// 加载状态
const loading = ref(true);

// 区域选择数据
const regions: any = ref([]);
const zones: any = ref([]);

const lines: any = ref([]);

// 点击切换线路的时候清除操作系统数据
const clearOS = () => {
  console.log(serverBuy.osVersions, serverBuy.osTypes, '点击切换线路的时候清除操作系统数据');
  serverBuy.collectConfig.systemVersionId = null;
  serverBuy.collectConfig.systemClassId = null;

  if (serverBuy.osTypes.length !== 0) {
    serverBuy.osTypes.forEach((item: any) => {
      item.active = false;
    });
  }
  serverBuy.osVersions = [];
  console.log(serverBuy.osVersions, serverBuy.osTypes, '点击切换线路的时候清除操作系统数据');
};

const setActive = async (selectedIndex: number, arr: any, type: string) => {
  console.log(arr);

  if (type === 'region') {
    // 点击地域
    console.log(arr[selectedIndex].id);
    await getRightRegion(regions.value[selectedIndex].id);
    regions.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      if (item.active) {
        serverBuy.collectConfig.regionId = item.id;
        serverBuy.userServerConf.region = item.name;
      }
    });
    // 线路清空
    lines.value = [];
    serverBuy.collectConfig.harddisks = 0;
    serverBuy.collectConfig.bandwidth = 0;
    serverBuy.priceData = null;

    serverBuy.lineDetail = null;
    clearOS();
  } else if (type === 'zone') {
    // 点击可用区：拉取新线路列表后，默认选中该可用区下第一条线路（复用点击线路的更新逻辑）
    await getLine(zones.value[selectedIndex].id);
    zones.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      if (item.active) {
        serverBuy.collectConfig.availableId = item.id;
        serverBuy.userServerConf.available = item.name;
      }
    });
    serverBuy.collectConfig.harddisks = 0;
    serverBuy.collectConfig.bandwidth = 0;
    serverBuy.priceData = null;
    clearOS();
    if (lines.value.length > 0) {
      await setActive(0, lines.value, 'line');
    } else {
      serverBuy.collectConfig.lineId = null;
      serverBuy.collectConfig.lineName = null;
      serverBuy.lineDetail = null;
    }
  } else if (type === 'line') {
    // 点击线路
    console.log('🔄 用户切换线路，selectedIndex:', selectedIndex);
    await getLineDetail(lines.value[selectedIndex].id);

    console.log('8888888888888888888888888888');
    lines.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      if (item.active) {
        serverBuy.collectConfig.lineId = item.id;
        serverBuy.collectConfig.lineName = item.name;
        console.log('✅ 更新 lineId:', item.id, 'lineName:', item.name);
      }
    });
    serverBuy.collectConfig.bandwidth = serverBuy.lineDetail.bandwidthMinSize;
    console.log('✅ 更新 bandwidth:', serverBuy.lineDetail.bandwidthMinSize);
    console.log(lines.value, '点击后');
    clearOS();
    serverBuy.collectConfig.defense = serverBuy.lineDetail?.defenseFreeSize;

    serverBuy.collectConfig.dataDiskFreeSize = serverBuy.lineDetail.dataDiskMinSize;
    serverBuy.collectConfig.systemDiskSize = serverBuy.lineDetail.systemDiskMinSize;
    console.log('✅ 更新磁盘配置:', {
      dataDisk: serverBuy.lineDetail.dataDiskMinSize,
      systemDisk: serverBuy.lineDetail.systemDiskMinSize
    });

    serverBuy.userServerConf.os = '暂无数据';
    serverBuy.userServerConf.version = '暂无数据';
  }
};

// 获取地域数据
const getRegion = async () => {
  const { data: res } = await useApiFetch('/region/page', {
    params: {
      current: 1,
      size: 999999,
    },
  });
  console.log(res, '获取地域数据');
  if (res.code === 200) {
    if (res.data.records.length === 0) {
      serverBuy.lineDetail = null;
      serverBuy.collectConfig.regionId = null;
      serverBuy.collectConfig.availableId = null;
      serverBuy.collectConfig.lineId = null;
    } else {
      regions.value = res.data.records.map((item: any) => {
        return { name: item.regionName, active: false, id: item.id };
      });
    }
  }
  console.log(res, 'LLLLLLL');
};

// 获取可用区数据
const getRightRegion = async (regionId: string) => {
  const { data: res } = await useApiFetch('/available/region', {
    params: {
      regionId,
    },
  });
  if (res.code === 200) {
    if (res.data.length === 0) {
      window.$message?.warning('默认地域下没有可用区');
      serverBuy.lineDetail = null;
      serverBuy.collectConfig.availableId = null;
      serverBuy.collectConfig.lineId = null;
      serverBuy.collectConfig.harddisks = 0;
      serverBuy.collectConfig.bandwidth = 0;
      serverBuy.userServerConf.ssd = 0;
      serverBuy.userServerConf.cpu = '0';
      serverBuy.userServerConf.ram = '0';
      serverBuy.userServerConf.available = '';
      serverBuy.priceData = null;

      serverBuy.collectConfig.lineName = '--';
      serverBuy.collectConfig.systemDiskSize = 0;
      serverBuy.collectConfig.dataDiskFreeSize = 0;
      // serverBuy.collectConfig.defense = 0;
      zones.value = [];
      lines.value = [];
    } else {
      zones.value = res.data.map((item: any) => {
        return {
          name: item.availableName,
          desc: useDateFormat(item.createTime, 'YYYY-MM-DD'),
          active: false,
          id: item.id,
        };
      });
    }
  }
};

// 获取线路数据
const getLine = async (availableId: string) => {
  const { data: res } = await useApiFetch('/line/available', {
    params: {
      availableId,
    },
  });
  if (res.code === 200) {
    if (res.data.length === 0) {
      window.$message?.warning('默认可用区下没有线路');
      serverBuy.lineDetail = null;
      serverBuy.collectConfig.lineId = null;
      lines.value = [];
    } else {
      lines.value = res.data.map((item: any) => {
        return { name: item.line_name, active: false, id: item.id };
      });
    }
  }
};

// 查询线路详情
const getLineDetail = async (id: string) => {
  const { data: res } = await useApiFetch('/line/detail', {
    params: {
      id,
    },
  });

  if (res.code === 200) {
    serverBuy.lineDetail = res.data;
  }
};

// 初始化数据
const initData = async () => {
  console.log('🎯 region.vue: 开始初始化数据...');
  loading.value = true;
  try {
    await getRegion();
  if (regions.value.length > 0) {
    await getRightRegion(regions.value[0]?.id);
    regions.value[0].active = true;
    regions.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.regionId = item.id;
        serverBuy.userServerConf.region = item.name;
        console.log('✅ 设置 regionId:', item.id);
      }
    });
  }
  if (zones.value.length > 0) {
    await getLine(zones.value[0]?.id);
    zones.value[0].active = true;
    zones.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.availableId = item.id;
        serverBuy.userServerConf.available = item.name;
        console.log('✅ 设置 availableId:', item.id);
      }
    });
  }
  if (lines.value.length > 0) {
    await getLineDetail(lines.value[0]?.id);
    lines.value[0].active = true;
    lines.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.lineId = item.id;
        serverBuy.collectConfig.lineName = item.name;
        console.log('✅ 设置 lineId:', item.id);
      }
    });
    serverBuy.collectConfig.dataDiskFreeSize = serverBuy.lineDetail.dataDiskMinSize;
    serverBuy.collectConfig.systemDiskSize = serverBuy.lineDetail.systemDiskMinSize;
    serverBuy.collectConfig.bandwidth = serverBuy.lineDetail.bandwidthMinSize;
    serverBuy.collectConfig.defense = serverBuy.lineDetail?.defenseFreeSize;
    console.log('✅ 设置磁盘和带宽:', {
      dataDisk: serverBuy.lineDetail.dataDiskMinSize,
      systemDisk: serverBuy.lineDetail.systemDiskMinSize,
      bandwidth: serverBuy.lineDetail.bandwidthMinSize
    });
    
    // 默认选择第一个配置的 CPU 和内存
    if (serverBuy.lineDetail.serverLineSkuList && serverBuy.lineDetail.serverLineSkuList.length > 0) {
      const firstConfig = serverBuy.lineDetail.serverLineSkuList[0];
      serverBuy.collectConfig.cpu = firstConfig.cpu;
      serverBuy.collectConfig.ram = firstConfig.ram;
      serverBuy.userServerConf.cpu = firstConfig.cpu;
      serverBuy.userServerConf.ram = firstConfig.ram;
      console.log('✅ 设置 CPU 和内存:', { cpu: firstConfig.cpu, ram: firstConfig.ram });
    }
  }

  console.log('🎯 region.vue: 初始化完成，最终配置:', { ...serverBuy.collectConfig });
  } finally {
    loading.value = false;
  }
};
onMounted(() => {
  console.log('🎯 region.vue: onMounted 触发');
  initData();
});
</script>

<style lang="scss" scoped>
.isactive {
  background: #f0f7ff !important;
  border: 1px solid #bfdbfe !important;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.15) !important;
}

:deep(.el-button + .el-button) {
  margin-left: 0;
}
</style>
