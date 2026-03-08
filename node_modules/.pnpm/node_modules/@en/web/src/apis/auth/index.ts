import axios from "axios";
import type { Token } from "@en/common/user";
import type { Response } from "../index";

const refreshServer = axios.create({
  baseURL: "/api/v1",
  timeout: 50000,
});

// 响应拦截器
refreshServer.interceptors.response.use(
  (res) => {
    return res.data;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// 导出刷新token接口
export const refreshTokenApi = (data: Omit<Token, "accessToken">) =>
  refreshServer.post("/user/refresh-token", data) as Promise<Response<Token>>;

// 为什么要分开 隔离起来
// 1. 防止死循环
// 2. 不会携带token
// 3. 安全策略
