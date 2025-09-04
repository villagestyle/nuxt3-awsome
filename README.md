# Element Plus with Nuxt 3 Minimal Starter

- SSR Preview: <https://element-plus-nuxt.vercel.app/>
- SSG Preview: <https://nuxt-starter.element-plus.org/>

We recommend to look at the [Nuxt 3 Docs](https://nuxt.com/) and [Element Plus Docs](https://element-plus.org/).

> If you are looking for a Vite + Vue + Element Plus starter, check out [element-plus-vite-starter](https://github.com/element-plus/element-plus-vite-starter/).

## Setup

Make sure to install the dependencies

```bash
pnpm install
```

## Development

Start the development server on `http://localhost:3000`

```bash
pnpm dev
```

More info about [nuxt deployment](https://nuxt.com/docs/getting-started/deployment#presets).

Run `npm run generate` to generate static html in `.output/public`.

## Production

Build the application for production:

```bash
pnpm build
```

Checkout the [deployment documentation](https://nuxt.com/docs/getting-started/deployment).

## Deploy

You need set `NITRO_PRESET=vercel-edge`, see [Nuxt on Vercel](https://vercel.com/docs/frameworks/nuxt#edge-functions).

## Ref

- [vitesse-nuxt3](https://github.com/antfu/vitesse-nuxt3)


## 部署

在Windows环境下如果要使用pm2持久化服务，需要手动进行pm2命令的输入：pm2 start node --name NuxtApp -- .output/server/index.mjs（PM2在windows下存在url获取失败的问题

在linux环境下可以直接通过pm2 start启动配置文件


## Plugins
插件执行顺序
按文件名字母顺序执行
数字前缀可以控制执行顺序
服务端插件先于客户端插件执行

与中间件的区别
特性	插件 (Plugins)	中间件 (Middleware)
执行时机	应用初始化时	路由导航时
用途	扩展应用功能	路由守卫/验证
执行频率	一次	每次路由变化
访问范围	全局	特定路由

最佳实践
按功能分类：认证、API、UI组件等分别创建插件
使用数字前缀控制执行顺序
区分环境：使用 .client 和 .server 后缀
避免副作用：插件应该是纯函数，避免修改外部状态
性能考虑：避免在插件中执行耗时操作