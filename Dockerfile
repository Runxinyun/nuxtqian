# 使用 Node.js 20.18.0 作为基础镜像
FROM node:20.18.0-slim

# 设置工作目录
WORKDIR /app

# 全局安装 pnpm
RUN npm install -g pnpm

# 复制 package.json 和 pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./



# 安装所有依赖（包括开发依赖）
RUN pnpm install --frozen-lockfile

# 复制 Nuxt 项目源文件
COPY . .

RUN pnpm install increase-memory-limit
RUN pnpm install cross-env

# 运行内存修复脚本（确保 cross-env 和 increase-memory-limit 可用）
RUN pnpm run fix-memory-limit

# 运行 Nuxt 构建，生成 .output
RUN pnpm run build

# 暴露 Nuxt 默认端口 3000
EXPOSE 3000

# 启动 Nuxt 应用
CMD ["node", ".output/server/index.mjs"]