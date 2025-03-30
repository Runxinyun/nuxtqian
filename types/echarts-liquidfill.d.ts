declare module 'echarts-liquidfill' {
  export interface LiquidFillSeriesOption {
    // 根据你的实际需要定义属性
    type?: string;
    data?: any[]; // 可以根据实际数据结构细化
    [key: string]: any; // 临时允许任意属性
  }
}
