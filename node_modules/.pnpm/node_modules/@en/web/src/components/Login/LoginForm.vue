<template>
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">欢迎回来</h1>
    <p class="text-gray-500 text-sm">请登录您的账户以继续</p>
  </div>
  <el-form ref="formRef" :model="form" :rules="rules" class="space-y-6">
    <el-form-item prop="phone">
      <el-input
        class="h-12"
        :maxlength="11"
        v-model="form.phone"
        placeholder="请输入手机号"
        size="large"
        :prefix-icon="User"
      ></el-input>
    </el-form-item>
    <el-form-item prop="password">
      <el-input
        class="h-12"
        v-model="form.password"
        type="password"
        placeholder="请输入密码"
        size="large"
        :prefix-icon="Lock"
        show-password
      ></el-input>
    </el-form-item>
    <el-form-item>
      <el-button
        class="w-full h-12 text-base font-semibold bg-linear-to-r from-indigo-500 to-purple-600 hover:to-purple-700 border-0"
        type="primary"
        size="large"
        @click="handleLogin"
        >登录</el-button
      >
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { Lock, User } from "@element-plus/icons-vue";
import { ref, toRaw, useTemplateRef } from "vue";

import { login } from "@/apis/user"; // 注册接口
import type { UserLogin } from "@en/common/user"; // 注册类型
import md5 from "md5"; // 用于密码加密
import { ElMessage } from "element-plus";
import { useUserStore } from "@/stores/user";
import { useLogin } from "@/hooks/useLogin";

const formRef = useTemplateRef("formRef");

const userStore = useUserStore();
const { hide } = useLogin();

const form = ref<UserLogin>({
  phone: "",
  password: "",
});

const rules = {
  phone: [
    { required: true, message: "请输入手机号", trigger: "blur" },

    {
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入密码",
      trigger: "blur",
    },
  ],
  password: [
    {
      required: true,
      message: "请输入密码",
      trigger: "blur",
    },
  ],
};

const handleLogin = async () => {
  await formRef.value?.validate();

  const res = await login({
    ...toRaw(form.value),
    password: toRaw(md5(form.value.password)),
  });
  if (res.code === 200) {
    console.log(res.data);
    userStore.setUser(res.data);
    ElMessage.success(res.message);
    hide(); // 关闭弹窗
  } else {
    ElMessage.error(res.message);
  }
};
</script>

<style scoped></style>
