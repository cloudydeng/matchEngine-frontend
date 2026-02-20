# Match Engine Frontend

React + Vite 前端项目，用于调用 Match Engine API 网关。

## 功能

- 用户登录
- 用户注册（支持邮箱验证码）
- 找回密码（发送验证码 + 重置密码）
- 响应式设计
- API 请求拦截和错误处理
- Token 自动管理

## 技术栈

- React 18.3.0
- React Router DOM 6.22.0
- Vite 5.1.0
- Axios 1.6.7

## 安装依赖

```bash
npm install
```

## 开发

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动。

## 构建

```bash
npm run build
```

## API 端点

通过网关（`http://localhost:8080`）调用以下 API：

- `POST /api/user/login` - 用户登录
- `POST /api/user/register` - 用户注册
- `POST /api/user/verify/send` - 发送验证码
- `POST /api/user/reset-password` - 重置密码
- `GET /api/user/info` - 获取用户信息

## 路由

- `/` - 首页（登录）
- `/login` - 登录页面
- `/register` - 注册页面
- `/forgot-password` - 找回密码页面
- `/dashboard` - 仪表盘（登录后）

## 注意事项

- 所有 API 请求通过 `/api` 前缀代理到网关
- Token 自动添加到请求头
- 响应拦截器自动处理错误和保存 Token
