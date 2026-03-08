export type ChatRole = "human" | "ai"; // 角色 human: 用户 ai: 助手
export type ChatRoleType =
  | "normal"
  | "master"
  | "business"
  | "qilinge"
  | "xiaoman"; // 角色
// 消息列表的对象类型

export type ChatMessageType = "reasoning" | "chat"; // 消息类型: reasoning 推理；chat: 聊天

export type ChatMessage = {
  role: ChatRole;
  content: string; // chat 聊天返回 的 内容
  reasoning?: string; //深度思考返回的内容
  type: ChatMessageType; // reasoning 深度思考的状态 chat 聊天的状态
};

// 消息列表
export type ChatMessageList = ChatMessage[];

// 定义左侧消息模式的对象类型
export type ChatMode = {
  label: string; // 标签
  id: string; // id
  role: ChatRoleType; // 角色
};

// 左侧消息模式列表
export type ChatModeList = ChatMode[];

// 定义发送消息的类型
export type ChatDto = {
  deepThink: boolean; // 深度思考
  webSearch: boolean; // 联网搜索
  role: ChatRoleType; // 角色
  content: string; // 内容
  userId: string; // 用户id
};
