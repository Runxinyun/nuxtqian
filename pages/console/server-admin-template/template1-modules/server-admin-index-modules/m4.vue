<template>
  <div 
    class="w-full grid grid-cols-1 md:grid-cols-2 gap-4"
    v-loading="loading"
    element-loading-text="加载光驱配置中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <el-card class="h-full sm:grid-cols-1" v-for="(item, index) in cardTitle" :key="index">
      <!-- <el-select v-model:value="item.value" :options="item.options" /> -->
      <el-select v-model="item.value" :placeholder="item.placeholder" size="large">
        <el-option v-for="(o, index) in item.options" :key="index" :label="o.label" :value="o.value" />
      </el-select>
      <el-divider />
      <div class="flex gap-x-4">
        <ElButton type="primary" @click="item.click" v-for="btn in item.btns" :key="btn">{{ btn }}</ElButton>
      </div>
      <template #header> <component :is="item.render"></component> </template>

      <template #footer> {{ item.footer }} </template>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { h, resolveComponent } from 'vue';
defineOptions({ name: 'ServerLog' });
const { t } = useI18n();

const loading = ref(false);

// 获取全局注册的 <Icon> 组件
const Icon = resolveComponent('Icon');

// 卡片title虚拟dom
const cardTitle: any = ref([
  {
    render: h('span', { class: 'flex items-center gapX' }, [
      h(Icon, { name: 'ion-disc-outline', fontSize: 21 }),
      'IOS',
      ,
    ]),
    footer: t('m4.boot_from_cd_after_mount'),
    btns: [t('m4.mount_iso'), t('m4.unmount_iso')],
    value: null,
    placeholder: t('m4.select_iso_file_1'),
    options: [
      {
        label: "Everybody's Got Something to Hide Except Me and My Monkey",
        value: 'song0',
      },
      {
        label: 'Drive My Car',
        value: 'song1',
      },
    ],
    click: () => {
      if (cardTitle.value[0].value) {
        console.log(cardTitle.value[0].value);
      } else {
        window.$message?.warning(t('m4.select_iso_file_2'));
      }
    },
  },
  {
    render: h('span', { class: 'flex items-center gapX' }, [
      h(Icon, { name: 'ion-play-circle-outline', fontSize: 21 }),
      t('m4.boot_item'),
      ,
    ]),
    footer: t('m4.auto_reboot_after_boot_selection'),
    btns: [t('m4.settings')],
    value: null,
    placeholder: t('m4.select_boot_operation_1'),
    options: [
      {
        label: 'IDE',
        value: 'IDE',
      },
      {
        label: 'CD',
        value: 'CD',
      },
    ],
    click: () => {
      if (cardTitle.value[1].value) {
        console.log(cardTitle.value[1].value);
      } else {
        window.$message?.warning(t('m4.select_boot_operation_2'));
      }
    },
  },
]);
</script>

<style lang="scss" scoped>
.text {
  text-align: center;
}
.cardbox {
  gap: 0 20px;
}
</style>
<style>
.gapX {
  gap: 0 10px;
}
</style>
