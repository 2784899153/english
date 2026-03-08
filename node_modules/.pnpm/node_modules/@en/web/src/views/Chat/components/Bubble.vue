<template>
  <div class="flex-1 h-150 bg-purple-50 flex flex-col">
    <div class="flex-1 overflow-auto">
      <div v-for="(item, index) in list" :key="index">
        <div
          v-if="item.role === 'human'"
          class="flex justify-end items-center gap-4 mt-5 mb-5 mr-5"
        >
          <div
            class="text-sm text-white max-w-[80%] rounded-lg p-2 bg-blue-500 shadow-md"
          >
            {{ item.content }}
          </div>
          <div>
            <el-avatar :size="35">user</el-avatar>
          </div>
        </div>
        <div v-else class="flex justify-start items-center gap-4 mt-5 mb-5">
          <div>
            <el-avatar :size="35">AI</el-avatar>
          </div>
          <div>
            <div
              v-if="item.role === 'ai' && item.reasoning"
              class="text-[12px] text-gray-500 max-w-[80%] p-2"
            >
              {{ item.reasoning }}
            </div>
            <div
              v-if="item.role === 'ai' && item.content !== ''"
              class="text-sm text-gray-700 max-w-[80%] bg-white rounded-lg p-2 shadow-md deepseek-markdown"
              v-html="parseMarkdown(item.content)"
            />
          </div>
        </div>
      </div>
      <div ref="chatRef"></div>
    </div>
    <div class="flex p-5 border-t border-gary-200 box-border flex-col gap-3">
      <!-- 功能选项 -->
      <div class="flex items-center gap-3">
        <div
          class="flex items-center gap-1 px-3 py-1 rounded-full text-xs cursor-pointer transition-all border"
          :class="
            deepThink
              ? 'bg-purple-100 border-purple-400 text-purple-700'
              : 'bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200'
          "
          @click="deepThink = !deepThink"
        >
          <span>🧠</span> <span>深度思考</span>
        </div>
        <div
          class="flex items-center gap-1 px-3 py-1 rounded-full text-xs cursor-pointer transition-all border"
          :class="
            webSearch
              ? 'bg-blue-100 border-blue-400 text-blue-700'
              : 'bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200'
          "
          @click="webSearch = !webSearch"
        >
          <span>🌐</span>
          <span>联网搜索</span>
        </div>
      </div>
      <!-- 输入框 -->
      <div class="flex">
        <el-input
          v-model="message"
          type="textarea"
          :rows="2"
          placeholder="请输入内容"
          @keyup.enter="sendMessage"
        ></el-input>
        <el-button
          class="ml-2"
          :icon="Position"
          type="primary"
          @click="sendMessage"
        ></el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, useTemplateRef, watch, nextTick } from "vue";
import { Position } from "@element-plus/icons-vue";
import type { ChatMessageList } from "@en/common/chat";
import { useUserStore } from "@/stores/user";
import { marked } from "marked";
import "@/assets/css/deep-seek.css";

const props = defineProps<{
  list?: ChatMessageList; // 消息列表
}>();

const emits = defineEmits(["onSendMessage"]);

const deepThink = ref(false); // 深度思考
const webSearch = ref(false); // 联网搜索

const chatRef = useTemplateRef<HTMLDivElement>("chatRef"); // 读取dom元素

const userStore = useUserStore();
const message = ref<string>(""); // 发送的内容

// 发送消息
const sendMessage = () => {
  const userId = userStore.user?.id;
  // fetchEventSource("/ai/v1/chat", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({
  //     role: "normal",
  //     content: message.value,
  //     userId: userId,
  //   }),
  // });

  if (!message.value) return;
  emits("onSendMessage", message.value, deepThink.value, webSearch.value);
  message.value = "";
};

// markdown 解析Html
const parseMarkdown = (content: string) => {
  if (!content) return "";
  return marked.parse(content);
};

watch(
  () => props.list,
  () => {
    nextTick(() => {
      chatRef.value?.scrollIntoView({ behavior: "smooth" });
    });
  },
  {
    immediate: true,
    deep: true,
  },
);
</script>

<style scoped></style>
