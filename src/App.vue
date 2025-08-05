<template>
  <router-view />
</template>

<script>
export default {
  name: 'App',
};
</script>

<style>
/* 确保 HTML 和 Body 占据整个视口，并移除默认边距和内边距 */
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  overflow: hidden; /* 防止出现滚动条 */
}

/* 统一的盒模型设置 */
* {
  box-sizing: border-box;
}

/* 确保 #app 元素也占据整个父级（body）空间 */
/* 【最终手段】
   为我们的覆盖规则添加 !important，使其拥有最高优先级，
   强制战胜来自其他全局文件的、同样带有 !important 的冲突样式。
*/
#app {
  width: 100% !important;
  height: 100% !important;
  max-width: none !important; /* 强制移除最大宽度限制 */
  margin: 0 !important;       /* 强制移除居中边距 */
  padding: 0 !important;      /* 强制移除内边距 */
  display: block !important;  
}
</style>
