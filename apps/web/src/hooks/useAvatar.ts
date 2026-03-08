import { uploadUrl } from "@/apis"; // 头像前缀
import defaultAvatar from "@/assets/images/avatar/default-avatar.webp"; // 默认头像
import { useUserStore } from "@/stores/user";
import { computed } from "vue";
export const useAvatar = () => {
  const userStore = useUserStore();
  const avatar = computed(() => {
    if (userStore.getUser?.avatar) {
      return uploadUrl + userStore.getUser.avatar;
    } else {
      return defaultAvatar;
    }
  });
  const customAvatar = (avatar: string) => {
    if (avatar) {
      return uploadUrl + avatar;
    } else {
      return defaultAvatar;
    }
  };
  return { avatar, customAvatar };
};
