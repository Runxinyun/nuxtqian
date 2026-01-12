<template>
  <section 
    class="region-select p-6 bg-white rounded-xl shadow-sm w-full"
    v-loading="loading"
    element-loading-text="加载配置数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择规格</h2>

    <!-- 统一渲染选择组 -->
    <div v-for="(group, groupIndex) in selectGroups" :key="group.label" class="select-group mb-6">
      <div class="select-options flex flex-col md:flex-row gap-4">
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>
        <div class="option-items grid grid-cols-2 md:grid-cols-6 gap-3 w-full">
          <div
            v-for="(item, index) in group.options"
            :key="index"
            @click="setActive(index, groupIndex)"
            :class="[
              item.active ? 'isactive' : '',
              'select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            <div class="item-content flex items-center gap-3">
              <div class="item-main flex items-center gap-3 flex-1">
                <div class="item-info flex flex-col gap-1">
                  <span class="item-name text-sm font-medium text-[#1e293b]">{{ item.name }}</span>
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
import { ref } from 'vue';

const loading = ref(false); // 加载状态

interface SelectItem {
  name: string;
  active: boolean;
}

interface SelectGroup {
  label: string;
  key: string;
  options: SelectItem[];
}

// 使用统一结构管理所有选项组
const selectGroups = ref<SelectGroup[]>([
  {
    label: '独立IP',
    key: 'region',
    options: [
      { name: `${88}个`, active: true },
      { name: `${88}个`, active: false },
    ],
  },
  {
    label: '防御峰值',
    key: 'line',
    options: [
      { name: `${88}G`, active: true },
      { name: `${88}G`, active: false },
    ],
  },
  {
    label: '带宽',
    key: 'auto',
    options: [
      { name: '支持', active: true },
      { name: '不支持', active: false },
    ],
  },
]);

// 设置激活项
const setActive = (selectedIndex: number, groupIndex: number) => {
  const group = selectGroups.value[groupIndex];
  group.options.forEach((item, idx) => {
    item.active = idx === selectedIndex;
  });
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
