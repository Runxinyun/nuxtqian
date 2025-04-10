// src/hooks/useExternalLink.ts
import { ref } from 'vue'

interface UseExternalLinkResult {
  openExternalLink: (url: string, target?: string) => void
  isLinkOpened: boolean
}

export function useExternalLink(): UseExternalLinkResult {
  const isLinkOpened = ref(false)

  const openExternalLink = (url: string, target: string = '_blank'): void => {
    // 使用 window.open 打开外部链接
    const newWindow = window.open(url, target)

    if (newWindow) {
      // 设置链接打开状态
      isLinkOpened.value = true
    } else {
      console.error('无法打开链接，请检查浏览器是否阻止弹出窗口。')
      isLinkOpened.value = false
    }
  }

  return {
    openExternalLink,
    isLinkOpened: isLinkOpened.value,
  }
}
