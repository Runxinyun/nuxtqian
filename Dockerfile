# 使用 Node.js 作为基础镜像
FROM node:20.18.0-slim

WORKDIR /app

RUN npm install -g pnpm

# 复制构建产物（包括 server + public）
COPY .output .output

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]