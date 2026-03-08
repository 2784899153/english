<template>
  <div
    v-if="isShow"
    class="fixed inset-0 w-full h-full z-40 bg-black opacity-30 blur-sm"
  />
  <Transition name="fade">
    <div v-if="isShow" class="fixed inset-0 shadow-lg z-50 p-30 pt-20">
      <div
        class="flex items-center gap-2 shadow-lg w-1/2 mx-auto p-3 bg-white"
        :class="
          wordList.length > 0
            ? 'rounded-tr-[10px] rounded-tl-[10px]'
            : 'rounded-[10px]'
        "
      >
        <el-icon size="20">
          <Search />
        </el-icon>
        <input
          class="w-full h-full text-sm border-none rounded-lg p-2 focus:outline-none"
          v-focus
          type="text"
          v-model="search"
          plcaeholder="搜索"
        />
      </div>
      <div
        v-if="wordList.length > 0"
        class="w-1/2 mx-auto max-h-125 border-t border-gray-200 overflow-y-auto"
      >
        <div
          class="bg-white hover:bg-blue-50 text-gray-800 p-4 cursor-pointer shadow-sm hover:shadow-md"
          v-for="item in wordList"
          :key="item.id"
          @click="copyWord(item.word)"
        >
          <div class="text-sm font-semibold text-blue-600 mb-1">
            {{ item.word }}
          </div>
          <div
            class="text-sm text-gray-700 mb-1 overflow-hidden line-clamp-2"
            v-html="item.translation"
          />
        </div>
      </div></div
  ></Transition>
</template>

<script setup lang="ts">
import { Search } from "@element-plus/icons-vue";
import { ref, watch, customRef } from "vue";
import type { Word } from "@en/common/work";
import { getWorkBookList } from "@/apis/work-book";
import { ElMessage } from "element-plus";

// const search = ref(""); // 搜索值

const wordList = ref<Word[]>([]); // 搜索结果
const isShow = ref(false); // 用于显示弹窗的展示与隐藏

// ReturnType 是 一个泛型工具，专门用于获取函数的返回类型(此处运用纯粹为知识点讲解)
let timer: ReturnType<typeof setTimeout> | null = null;

// watch(
//   () => search.value,
//   (newVal) => {
//     if (timer) {
//       clearTimeout(timer);
//     }
//     timer = setTimeout(() => {
//       console.log("看看数据", newVal);
//     }, 500);
//   }
// );

// //      @input="searchWord"
// const searchWord = () => {
//   if (timer) {
//     clearTimeout(timer);
//   }
//   timer = setTimeout(() => {
//     console.log("看看数据", search.value);
//   }, 500);
// };

const search = customRef((track, trigger) => {
  let value = ""; // 默认值
  return {
    get() {
      track(); // 告诉vue追踪value的值
      return value;
    },
    set(newValue: string) {
      value = newValue;
      if (timer) {
        clearTimeout(timer);
      }
      timer = setTimeout(() => {
        // console.log(value);
        getList();
        trigger(); // 告诉vue触发value的值，从而触发依赖
      }, 500);
    },
  };
}); // 搜索值

// 数据获取
const getList = async () => {
  const res = await getWorkBookList({
    word: search.value,
    page: 1,
    pageSize: 20,
  });
  if (res.success) {
    wordList.value = res.data.list;
  }
};

// 键盘监听事件
window.addEventListener("keydown", (e: KeyboardEvent) => {
  if (e.key === "f" && e.ctrlKey) {
    // 阻止默认事件（可以自己屏蔽看效果就知道了）
    e.preventDefault();
    isShow.value = true;
    // 防止页面可以进行滚动
    document.body.style.overflow = "hidden";
  }
  if (e.key === "Escape") {
    isShow.value = false;
    search.value = "";
    document.body.style.overflow = "auto";
  }
});

const copyWord = (word: string) => {
  try {
    navigator.clipboard.writeText(word); // 使用要求 必须为 localhost 或者 https
    ElMessage.success("复制成功");
  } catch (error) {
    ElMessage.error("复制失败");
  }
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.5);
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style>
