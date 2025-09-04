export default defineNuxtPlugin(() => {
  // 仅在服务端执行
  console.log('服务端插件执行')
  
  // 可以访问 Node.js API
  if (process.server) {
    // 服务端配置
    console.log('服务端环境:', process.env.NODE_ENV)
  }
})