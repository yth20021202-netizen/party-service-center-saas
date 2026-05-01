# 党群服务中心 SaaS 平台 - 后端

## 技术栈
- NestJS 10
- TypeORM + MySQL 8.0
- JWT 认证
- RBAC 权限控制
- 租户数据隔离

## 快速启动

### 1. 准备 MySQL
```bash
# 导入数据库
mysql -u root -p < init.sql
```

### 2. 修改配置
编辑 `.env` 文件，配置数据库连接信息。

### 3. 安装依赖 & 启动
```bash
npm install
npm run start:dev
```

服务运行在 http://localhost:8080

### 4. 默认账号
- 超级管理员：admin / admin123

## API 接口
所有接口以 `/api` 为前缀，需要 JWT Token 认证（`Authorization: Bearer <token>`）。
