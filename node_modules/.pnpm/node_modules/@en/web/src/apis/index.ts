import axios from "axios";
import { useUserStore } from "@/stores/user";
import router from "@/router";
import { refreshTokenApi } from "./auth";
import { ElMessage } from "element-plus"; //引入element-plus的提示框

export const uploadUrl = import.meta.env.DEV
  ? "http://192.168.31.152:9000"
  : "线上地址待定";

export const timeout = 50000;

// 后端服务
export const serverApi = axios.create({
  baseURL: "/api/v1",
  timeout,
});

let isRefreshing = false; // 是否正在刷新token
let requestQueue: ((newAccessToken: string) => void)[] = []; // 存储失败的请求

// 请求拦截器
serverApi.interceptors.request.use((config) => {
  const userStore = useUserStore();
  if (userStore.getAccessToken) {
    config.headers.Authorization = `Bearer ${userStore.getAccessToken}`;
  }
  return config;
});

// 响应拦截器
serverApi.interceptors.response.use(
  (res) => {
    return res.data;
  },
  async (error) => {
    if (error.code === "ERR_NETWORK") {
      ElMessage.error("网络连接失败,请重试");
      return Promise.reject(error);
    }
    if (error.response.status !== 401) {
      return Promise.reject(error);
    }
    // 处理401 情况
    const userStore = useUserStore();
    const accessToken = userStore.getAccessToken;
    const refreshToken = userStore.getRefreshToken;
    const originalRequest = error.config;
    console.log(originalRequest);

    if (!accessToken || !refreshToken) {
      ElMessage.error("登录已过期,请重新登录"); //新增提示
      userStore.logout();
      router.replace("/");
      return Promise.reject(error);
    }

    // 刷新token
    if (isRefreshing) {
      return new Promise((resolve) => {
        requestQueue.push((newAccessToken: string) => {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          resolve(serverApi(originalRequest));
        });
      });
    }
    isRefreshing = true; // 设置正在刷新token
    try {
      const newToken = await refreshTokenApi({ refreshToken: refreshToken });
      if (newToken.success) {
        userStore.updateToken(newToken.data);
      } else {
        ElMessage.error("登录已过期,请重新登录"); //新增提示
        userStore.logout();
        router.replace("/");
        return Promise.reject(error);
      }
      const newAccessToken = newToken.data.accessToken;
      requestQueue.forEach(
        (callback) => callback(newAccessToken), // 执行存储请求
      );
      return serverApi(originalRequest);
    } catch (error) {
      return Promise.reject(error);
    } finally {
      requestQueue = []; // 清空队列
      isRefreshing = false; // 重置刷新状态
    }
  },
);

// ai服务
export const aiApi = axios.create({
  baseURL: "/ai/v1",
  timeout,
});

// 拦截器
aiApi.interceptors.response.use((res) => {
  return res.data;
});

// 返回格式
export interface Response<T = any> {
  timestamp: string;
  path: string;
  message: string;
  code: number;
  success: boolean;
  data: T;
}
