<template>
  <el-skeleton
    :rows="5"
    class="p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full"
    loading
    v-if="isPending"
    animated
  />
  <section v-else class="config-select p-6 bg-white rounded-xl shadow-sm">
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择配置</h2>

    <!-- I/O优化选项 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">I/O优化</div>
      <div class="row-content flex-1">
        <div class="io-option">
          <span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium">免费开启</span>
        </div>
      </div>
    </div>

    <!-- CPU选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">CPU：</div>
      <div class="row-content flex-1">
        <div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full">
          <el-button
            v-if="serverBuy.lineDetail"
            v-for="(cpu, index) in cpus"
            :key="index"
            @click="setActive(index, cpus, 'cpu')"
            :class="[
              cpu.active ? 'isactive' : '',
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            {{ cpu.name }}
          </el-button>

          <el-button
            v-else
            :class="[
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            暂无数据
          </el-button>
        </div>
      </div>
    </div>

    <!-- 内存选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">内存：</div>
      <div class="row-content flex-1">
        <div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full">
          <el-button
            v-if="serverBuy.lineDetail"
            v-for="(memory, index) in memories"
            :key="index"
            @click="setActive(index, memories, 'memory')"
            :class="[
              memory.active ? 'isactive' : '',
              'min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            {{ memory.name }}
          </el-button>
          <el-button
            v-else
            :class="[
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            暂无数据
          </el-button>
        </div>
      </div>
    </div>

    <!-- 系统盘选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">系统盘：</div>
      <div class="row-content flex-1">
        <div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full">
          <el-button
            type="primary"
            class="option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 rounded-lg transition-all"
            :plain="true"
          >
            免费开启
          </el-button>
        </div>
      </div>
    </div>

    <!-- 防御峰值选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">防御峰值：</div>
      <div class="row-content flex-1">
        <div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full">
          <el-button
            v-if="serverBuy.lineDetail"
            v-for="(defense, index) in defenses"
            :key="index"
            @click="setActive(index, defenses, 'defense')"
            :class="[
              defense.active ? 'isactive' : '',
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            {{ defense.name }}
          </el-button>
          <el-button
            v-else
            :class="[
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            暂无数据
          </el-button>
        </div>
      </div>
    </div>

    <!-- 数据盘选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">数据盘：</div>
      <div class="row-content flex-1">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full">
            <el-slider
              v-model="serverBuy.collectConfig.harddisks"
              :min="serverBuy.lineDetail?.hardDiskMinSize"
              :max="serverBuy.lineDetail?.hardDiskMaxSize"
              show-input
              :step="serverBuy.lineDetail?.hardDiskStep"
              :disabled="serverBuy.lineDetail ? false : true"
            />
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
              已选择：
              <el-button type="primary" text size="small">{{ serverBuy.collectConfig.harddisks }}G</el-button>
              最大可选择
              <el-button type="primary" text size="small">{{ serverBuy.lineDetail?.hardDiskMaxSize || 0 }}G</el-button>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 带宽选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">公网带宽：</div>
      <div class="row-content flex-1">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full">
            <el-slider
              v-model="serverBuy.collectConfig.bandwidth"
              :min="serverBuy.lineDetail?.bandwidthMinSize"
              :max="serverBuy.lineDetail?.bandwidthMaxSize"
              show-input
              :disabled="serverBuy.lineDetail ? false : true"
            />
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
              已选择：
              <el-button type="primary" text size="small">{{ serverBuy.collectConfig.bandwidth }}Mbps</el-button>
              最大可选择
              <el-button type="primary" text size="small"
                >{{ serverBuy.lineDetail?.bandwidthMaxSize || 0 }}Mbps</el-button
              >
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import { useTimeoutFn } from '@vueuse/core';

const { isPending, start, stop } = useTimeoutFn(() => {
  /* ... */
}, 1000);
const serverBuy = serverBuyStore();
const dataDisk = ref(0); // 默认数据盘 100GB
const bandwidth = ref(0); // 默认带宽 5Mbps

// 配置选择数据
const cpus: any = ref([]);
const memories: any = ref([]);
const defenses: any = ref([]);

// 设置选中
const setActive = async (selectedIndex: number, arr: any, type: string) => {
  console.log(arr, 'OOOOOOOO');

  if (type === 'cpu') {
    // 根据cpu查询类存
    await getLineCpu(arr[selectedIndex]);
    memories.value[0].active = true;
    console.log(memories.value, 'EEEEEEEEEEEEEE');
    serverBuy.collectConfig.ram = memories.value[0].v;
    serverBuy.userServerConf.ram = memories.value[0].v;

    cpus.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      if (item.active) {
        serverBuy.collectConfig.cpu = item.v;
        serverBuy.userServerConf.cpu = item.v;
      }
    });
  } else if (type === 'memory') {
    // 选择内存
    memories.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      if (item.active) {
        serverBuy.collectConfig.ram = item.v;
        serverBuy.userServerConf.ram = item.v;
      }
    });
  } else if (type === 'defense') {
    // 选择防御
    defenses.value.forEach((item: any, index: any) => {
      item.active = index === selectedIndex;
      if (item.active) {
        serverBuy.collectConfig.defense = item.v;
      }
    });
  }
};

// 根据线路下的cpu查询类存
const getLineCpu = async (item: any) => {
  console.log(item);
  if (serverBuy.lineDetail) {
    const { data: res } = await useApiFetch('/member/line/sku/cpu', {
      params: {
        lineId: serverBuy.lineDetail?.id,
        cpu: item.v,
      },
    });
    console.log(res, '查询线路下的cpu');
    if (res.code === 200) {
      memories.value = res.data.map((item: any, index: number) => {
        // if (index === 0) {
        //   serverBuy.collectConfig.ram = item.v;
        //   serverBuy.userServerConf.ram = item.v;
        // }

        return { name: item.ram + 'G', active: false, id: item.id, v: item.ram };
      });
    }
  }
};

// 初始化数据
const initData = async () => {
  const uniqueCpus = new Map();
  serverBuy.lineDetail?.serverLineSkuList.forEach((item: any) => {
    if (!uniqueCpus.has(item.cpu)) {
      uniqueCpus.set(item.cpu, { name: item.cpu + '核', active: false, id: item.id, v: item.cpu });
    }
  });
  cpus.value = Array.from(uniqueCpus.values());

  if (cpus.value.length > 0) {
    await getLineCpu(cpus.value[0]);
    memories.value[0].active = true;
    if (serverBuy.lineDetail) {
      defenses.value = serverBuy.lineDetail?.defenseSize
        .split(',')
        .map((item: any) => ({ name: item + 'G', active: false, v: Number(item) }));
      defenses.value[0].active = true;
      cpus.value[0].active = true;

      dataDisk.value = serverBuy.lineDetail.hardDiskMinSize;
      bandwidth.value = serverBuy.lineDetail.bandwidthFreeSize;
    }
    // 寻找cpu
    cpus.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.cpu = item.v;
        serverBuy.userServerConf.cpu = item.v;
      }
    });
  }
  // 寻找内存
  if (memories.value.length > 0) {
    memories.value.forEach((item: any) => {
      if (item.active) {
        serverBuy.collectConfig.ram = item.v;
        serverBuy.userServerConf.ram = item.v;
      }
    });
  }
  // 寻找防御峰值
  if (defenses.value.length > 0) {
    defenses.value.forEach((item: any) => {
      if (item.active) {
        console.log(item.v, '寻找防御峰值');
        serverBuy.collectConfig.defense = item.v;
      }
    });
  }
  // 初始化密码
  let n = generateRandomPassword();
  serverBuy.collectConfig.loginPassword = n;
  serverBuy.collectConfig.loginPassword2 = n;
};

watchEffect(() => {
  initData();
});
// getLineCpu();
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
<style>
.el-slider__runway {
  min-height: 32px !important;
}
.el-slider__bar {
  min-height: 32px;
}
.el-slider__button {
  position: relative;
  height: 39px;
  border-radius: 3px;
  &::after {
    content: '|||';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: var(--el-color-primary);
  }
}
.el-slider__runway {
  background-color: transparent;
  border: 1px solid var(--el-border-color);
}
.el-slider__button-wrapper {
  width: max-content;
}
.el-slider__button-wrapper {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.el-slider__stop {
  bottom: 0px;
}
.el-slider__marks-text {
  margin-top: 42px;
}
</style>
