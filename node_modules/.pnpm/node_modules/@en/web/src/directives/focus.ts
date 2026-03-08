import type { App, Plugin } from "vue";

export default {
  install(app: App) {
    app.directive("focus", {
      //   created(el: HTMLElement) {
      //     console.log("创建");
      //   },
      //   updated(el: HTMLElement) {
      //     console.log("更新");
      //   },
      mounted(el: HTMLElement) {
        el.focus();
      },
    });
  },
} as Plugin;
