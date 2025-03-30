<template>
  <div class="iMain">
    <maintop></maintop>
    <div class="serversafe">
      <mainM></mainM>
    </div>
    <div class="serversafe">
      <mainB></mainB>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import maintop from './main/maintop.vue'
import mainM from './main/mainM.vue'
import mainB from './main/mainB.vue'
</script>

<style lang="scss" scoped>
.iMain {
  height: 100%;
  font-family: 'han';

  .serversafe {
    margin-top: 20px;
  }
}
</style>
