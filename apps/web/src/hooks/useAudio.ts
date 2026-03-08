// 配置
export interface Options {
  rate?: number; // 语速 0-1
  volume?: number; // 音量 0-1
  pitch?: number; // 音调0-2
  lang?: string; // 语言
}

let instance: SpeechSynthesisUtterance | null = null;

const getInstance = (option: Options) => {
  if (!instance) {
    instance = new SpeechSynthesisUtterance();
    const { rate = 0.7, volume = 1, pitch = 1, lang = "en-US" } = option;
    instance.rate = rate;
    instance.volume = volume;
    instance.pitch = pitch;
    instance.lang = lang;
  }
  return instance;
};

export const useAudio = (option: Options) => {
  // 初始化发音api
  const pronounce = getInstance(option);

  //   编写方法
  const playAudio = (word: string) => {
    pronounce.text = word; // 设置发音的单词
    speechSynthesis.speak(pronounce); // 播放发音
  };

  return {
    playAudio,
  };
};
