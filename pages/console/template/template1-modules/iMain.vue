<template>
  <div class="iMain">
    <mainM></mainM>
    <div class="mt-4">
      <mainB></mainB>
    </div>
  </div>
</template>

<script lang="ts" setup>
import mainM from './main/mainM.vue'
import mainB from './main/mainB.vue'
</script>

<style lang="scss" scoped>
.iMain {
  height: 100%;
  font-family: 'han';
}
</style>
