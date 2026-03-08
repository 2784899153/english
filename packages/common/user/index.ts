export interface User {
  id: string; // 用户id
  name: string; // 用户名
  email?: string | null; // 邮箱
  phone: string; // 手机号
  address?: string | null; // 地址
  password: string; // 密码
  avatar?: string | null; // 头像
  bio?: string | null; // 签名
  isTimingTask: boolean; // 是否开启定时任务
  timingTaskTime: string; // 定时任务时间
  wordNumber: number; // 单词数量
  dayNumber: number; // 打卡天数
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
  lastLoginAt?: Date | null; // 最后登录时间
}

// 更新用户的类型
export type UserUpdate = Pick<
  User,
  | "name"
  | "email"
  | "address"
  | "avatar"
  | "bio"
  | "isTimingTask"
  | "timingTaskTime"
>;

// 头像返回的类型
export type AvatarResult = {
  previewUrl: string; // 预览URL
  databaseUrl: string; // 数据库URL
};

// 登录类型
/* 
写法1：逼格不够高
export type UserLogin = {
  phone: string;
  password: string;
};
*/

// 写法2  使用ts的泛型工具 Pick
export type UserLogin = Pick<User, "phone" | "password">;

// 注册类型
export type UserRegister = Pick<User, "name" | "phone" | "email" | "password">;

// 返回类型 （不包含密码）

// 使用 Omit 排除
export type ResultUser = Omit<User, "password">;

// token的类型
export type Token = {
  accessToken: string; // 访问令牌
  refreshToken: string; // 刷新令牌
};

// 返回的类型 （包含token）
export type WebResultUser = ResultUser & {
  token: Token;
};

// token的载荷
export type TokenPayload = Pick<User, "name" | "email"> & {
  userId: User["id"];
};

// 刷新token的载荷
export type RefreshTokenPayload = TokenPayload & {
  tokenType: "refresh" | "access";
};
