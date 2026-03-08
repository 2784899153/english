import { ref, computed } from "vue";
import { defineStore } from "pinia";

import type { WebResultUser, Token, UserUpdate } from "@en/common/user";

export const useUserStore = defineStore(
  "user",
  () => {
    const user = ref<WebResultUser | null>(null); // 用户信息
    const setUser = (params: WebResultUser) => {
      user.value = params; // 设置用户信息
    };
    const getAccessToken = computed(() => user.value?.token.accessToken); // 导出 accessToken
    const getRefreshToken = computed(() => user.value?.token.refreshToken); // 导出 refreshToken
    const updateToken = (newToken: Token) => {
      user.value!.token = newToken;
    }; // 更新token
    const getUser = computed(() => user.value); // 获取用户信息
    // 更新用户信息
    const updateUser = (params: UserUpdate) => {
      user.value!.name = params.name; //名字
      user.value!.email = params.email; //邮箱
      user.value!.address = params.address; //地址
      user.value!.avatar = params.avatar; //头像
      user.value!.bio = params.bio; //签名
      user.value!.isTimingTask = params.isTimingTask; //是否开启定时任务
      user.value!.timingTaskTime = params.timingTaskTime; //定时任务时间
    };
    // 在设置界面默认获取的值
    const getUpdateUserInfo = computed<UserUpdate>(() => {
      return {
        name: user.value!.name,
        email: user.value!.email,
        address: user.value!.address,
        avatar: user.value!.avatar,
        bio: user.value!.bio,
        isTimingTask: user.value!.isTimingTask,
        timingTaskTime: user.value!.timingTaskTime,
      };
    });

    const logout = () => {
      user.value = null; // 退出登录
    };
    return {
      user,
      setUser,
      getUser,
      logout,
      getAccessToken,
      getRefreshToken,
      updateToken,
      updateUser,
      getUpdateUserInfo,
    };
  },
  {
    persist: true, // 持久化存储 localStorage
  },
);
