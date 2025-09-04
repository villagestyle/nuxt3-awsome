// nuxt3 plugins
// 通用插件（无后缀/global）
export default defineNuxtPlugin(nuxtApp => {
  // 仅在客户端执行
  console.log("客户端插件执行");

  // 可以访问 window、document 等浏览器 API
  if (process.client) {
    // 初始化客户端专有功能
    console.log("浏览器环境:", window.location.href);
  } else {
    // 仅在服务端执行
    // 可以访问 Node.js API
    console.log("服务端插件执行", process.server, process.env.NODE_ENV);
  }

  // 应用创建时
  nuxtApp.hook("app:created", vueApp => {
    console.log("Vue 应用已创建");
  });

  // 页面开始渲染
  nuxtApp.hook("page:start", () => {
    console.log("页面开始渲染");
  });

  // 页面渲染完成
  nuxtApp.hook("page:finish", () => {
    console.log("页面渲染完成");
  });
});
