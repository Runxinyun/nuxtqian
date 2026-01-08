// types/svg.d.ts

// 告诉 TS，所有 .svg 文件默认导出一个字符串 (即图片的 URL 路径)
declare module '*.svg' {
  const content: string;
  export default content;
}

// 如果你用了 vite-svg-loader 把 svg 当组件用，也可以加上这一段（可选）
declare module '*.svg?component' {
  import { FunctionalComponent, SVGAttributes } from 'vue';
  const src: FunctionalComponent<SVGAttributes>;
  export default src;
}
