import type { FetchOptions } from 'ofetch'; // 使用 ofetch 的类型，因为 $fetch 基于它

export const useApiFetch = (url: any, options: FetchOptions = {}) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl;
  const fullUrl = `${baseUrl}${url}`;

  return useFetch(fullUrl, options as any) as any;
};

export const useApiAsyncData = (key: any, url: any, options: FetchOptions = {}) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl;
  const fullUrl = `${baseUrl}${url}`;

  return useAsyncData(key, () => $fetch(fullUrl, options as any)) as any;
};
