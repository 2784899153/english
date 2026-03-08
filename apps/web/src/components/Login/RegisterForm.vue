<template>
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">欢迎注册</h1>
    <p class="text-gray-500 text-sm">请填写以下信息完成注册</p>
  </div>
  <el-form
    ref="formRef"
    :model="form"
    :rules="rules"
    label-width="80"
    label-position="top"
    class="space-y-6"
  >
    <el-form-item prop="name">
      <el-input
        class="h-12"
        v-model="form.name"
        placeholder="请输入用户名"
        size="large"
        :prefix-icon="User"
      />
    </el-form-item>
    <el-form-item prop="phone">
      <el-input
        class="h-12"
        v-model="form.phone"
        placeholder="请输入手机号"
        size="large"
        :prefix-icon="User"
      />
    </el-form-item>
    <el-form-item prop="email">
      <el-input
        class="h-12"
        v-model="form.email"
        placeholder="请输入邮箱(可选)"
        size="large"
        :prefix-icon="User"
      />
    </el-form-item>
    <el-form-item prop="password">
      <el-input
        class="h-12"
        v-model="form.password"
        type="password"
        placeholder="请输入密码"
        size="large"
        :prefix-icon="Lock"
      />
    </el-form-item>
    <el-form-item class="pt-4">
      <el-button
        class="w-full h-12 text-base font-semibold bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 border-0"
        type="primary"
        size="large"
        @click="handleRegister"
        >注册</el-button
      >
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { Lock, User } from "@element-plus/icons-vue";
import { ref, toRaw, useTemplateRef } from "vue";
import { register } from "@/apis/user"; // 注册接口
import type { UserRegister } from "@en/common/user"; // 注册类型
import md5 from "md5"; // 用于密码加密
import { ElMessage } from "element-plus";
import { useUserStore } from "@/stores/user";
import { useLogin } from "@/hooks/useLogin";

const formRef = useTemplateRef("formRef");

const userStore = useUserStore();
const { hide } = useLogin();

const form = ref<UserRegister>({
  name: "",
  phone: "",
  email: "",
  password: "",
});

const rules = {
  name: [
    { required: true, message: "请输入用户名", trigger: "blur" },
    {
      min: 2,
      max: 10,
      message: "用户名长度为2-10位",
      trigger: "blur",
    },
  ],
  phone: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入正确的手机号",
      trigger: "blur",
    },
  ],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    {
      min: 6,
      max: 16,
      message: "密码长度为6-16位",
      trigger: "blur",
    },
  ],
};

const handleRegister = async () => {
  await formRef.value?.validate(); // 触发校验
  // form.value.password = md5(form.value.password) // 不可取，因为会修改原数据

  const res = await register({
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
