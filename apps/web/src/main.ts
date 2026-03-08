import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

import "@/assets/base.css";

import ElementPlus from "element-plus";
import zhCn from "element-plus/es/locale/lang/zh-cn";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

import focusPlugin from "./directives/focus";

const app = createApp(App);

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate); // 使用 Pinia 持久化状态

app.use(pinia); // 使用 pinia
app.use(router);
app.use(ElementPlus, {
  locale: zhCn,
});

app.use(focusPlugin); // 使用 focus 指令
app.mount("#app");

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
