export default defineNuxtPlugin(() => {
  // 仅在客户端执行
  console.log('客户端插件执行')
  
  // 可以访问 window、document 等浏览器 API
  if (process.client) {
    // 初始化客户端专有功能
    console.log('浏览器环境:', window.location.href)
  }
})