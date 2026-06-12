# Hostex 微信小程序（电竞民宿）

百居易微信小程序订单接通项目，包含 Express 后端和微信小程序页面骨架。

## 当前结构

```text
config/       配置、MySQL 连接池
controllers/ 业务控制器
routes/      Express 路由
services/    Hostex API Client
models/      数据模型
db/          数据库 schema
miniprogram/ 微信小程序页面骨架
```

## 后端接口

```text
GET  /              健康文本
GET  /health        JSON 健康检查
GET  /api/orders   -> Hostex GET /reservation/query
GET  /api/orders/:id -> Hostex GET /reservation/detail
POST /api/orders/create -> Hostex POST /reservation/create
```

Hostex 认证通过环境变量配置：

```text
HOSTEX_OPERATOR_ID
HOSTEX_ACCESS_TOKEN
```

## 服务器基线

```text
Ubuntu 24.04
Node.js v22.22.3
npm 10.9.8
MySQL 8.0.46
database: hostex_booking
user: hostex_user
project dir: /opt/hostex-miniapp-backend
```

## 本地/服务器启动

不要提交真实 `.env`。以 `.env.example` 为模板配置环境变量后：

```bash
npm start
```

数据库建表 SQL 在 `db/schema.sql`。
