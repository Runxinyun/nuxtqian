import { a as useNow } from './index-CoPf0aiV.mjs';
import { ref } from 'vue';

const useResource = (fetchH, maxPolls = Infinity) => {
  const nowTime = ref("");
  const timeArr = ref([]);
  const cpuArr = ref([]);
  const memArr = ref([]);
  const BytesSentPersecArr = ref([]);
  const BytesReceivedPersecArr = ref([]);
  const loading = ref(false);
  let upNet = ref(0);
  let upLine = ref(0);
  let downLine = ref(0);
  useNow();
  return {
    nowTime,
    loading,
    timeArr,
    cpuArr,
    memArr,
    BytesSentPersecArr,
    BytesReceivedPersecArr,
    upNet,
    upLine,
    downLine
  };
};

export { useResource as u };
//# sourceMappingURL=resource-BFf4ke2o.mjs.map
