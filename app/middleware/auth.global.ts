// 全局中间件

/**
 * 位置：middleware/ 目录
 * 命名：文件名后缀 .global.ts 或 .global.js
 * 特点：自动在每次路由导航时执行
 */

export default defineNuxtRouteMiddleware((to, from) => {
  console.log("进入middleware");

  // 执行路由拦截逻辑
  if (to.path.includes("/chi")) {
    // 未登录时重定向到登录页
    return navigateTo("/ch");
  }
});
