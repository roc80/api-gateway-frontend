# 构建阶段
FROM node:22-alpine AS builder

WORKDIR /app

# 复制 package.json 和 pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# 安装 pnpm（锁定大版本，保证与本地及 CI 的 lockfile 行为一致）
RUN npm install -g pnpm@9

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建（禁用 git 检查，添加进度输出）
ENV NODE_ENV=production
ENV CI=true
RUN pnpm build

# 生产阶段
FROM nginx:alpine

# 复制构建产物到 nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
