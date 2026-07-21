export interface User {
  id: string;
  name: string;
  avatar: string;
  gender: 'male' | 'female';
  nativeLang: string;
  learningLang: string;
  isFollowing?: boolean;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  time: string;
  likes: number;
  authorLiked?: boolean;
}

export interface Gift {
  id: string;
  user: User;
  giftName: string;
  giftIcon: string;
  coinValue: number;
  timestamp: number; // For tie-breaking (latest first)
  isValid: boolean; // "有效礼物"
}

export interface Post {
  id: string;
  user: User;
  content: string;
  contentTranslation?: string;
  images: string[];
  tags: string[];
  likesCount: number;
  commentsCount: number;
  comments: Comment[];
  gifts: Gift[];
}

export interface TabConfig {
  id: string;
  nameCN: string;
  nameEN: string;
  switchEnabled: boolean;
}

export interface GlobalConfig {
  masterSwitch: boolean;
  globalThreshold: number;
  tabConfigs: { [tabId: string]: boolean };
  currentLanguage: 'zh' | 'en';
}
