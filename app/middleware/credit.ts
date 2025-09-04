// 命名中间件（文件名即中间件名称，普通的中间件）

/**
 * 位置：middleware/ 目录
 * 命名：普通文件名（不带 .global 后缀）
 * 特点：需要在页面或布局中手动指定使用
 */

export default defineNuxtRouteMiddleware((to, from) => {
  console.log("进入命名middleware");

  if (to.path.includes("/nl")) {
    return navigateTo("/en");
  }
});
