# 使用 Node.js 20.18.0 作为基础镜像
FROM node:20.18.0-slim

# 设置工作目录
WORKDIR /app

# 全局安装 pnpm
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# 复制预构建的 .output 文件夹
COPY .output .output

# 用本地的nginx配置文件覆盖镜像的Nginx配置
COPY nginx.conf /etc/nginx/nginx.conf

# 暴露 Nuxt 默认端口 3000
EXPOSE 3000

# 启动 Nuxt 应用
CMD ["node", ".output/server/index.mjs"]