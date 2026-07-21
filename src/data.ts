import { Post, User, Gift, Comment } from './types';

export const mockUsers: User[] = [
  {
    id: 'user1',
    name: '天使論',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200',
    gender: 'female',
    nativeLang: 'JP RU',
    learningLang: 'CN KR AR',
    isFollowing: false,
  },
  {
    id: 'user2',
    name: '惡魔論',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    gender: 'female',
    nativeLang: 'CN',
    learningLang: 'JP',
    isFollowing: true,
  },
  {
    id: 'user3',
    name: 'pさん',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    gender: 'female',
    nativeLang: 'EN PL',
    learningLang: 'JP',
    isFollowing: false,
  },
  {
    id: 'user4',
    name: '时君',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    gender: 'male',
    nativeLang: 'CN',
    learningLang: 'JP',
    isFollowing: false,
  },
  {
    id: 'user5',
    name: 'lll',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    gender: 'female',
    nativeLang: 'KR',
    learningLang: 'CN',
    isFollowing: false,
  },
  {
    id: 'user6',
    name: 'Emily Rose',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    gender: 'female',
    nativeLang: 'EN',
    learningLang: 'CN',
    isFollowing: true,
  }
];

export const mockGiftsList = [
  { name: '这帖子绝了！', icon: '👍', val: 9, isVip: false },
  { name: '神灯奇愿', icon: '🧞', val: 29, isVip: true },
  { name: '紫晶星翼', icon: '🦋', val: 89, isVip: true },
  { name: '黄金舟', icon: '⛵', val: 299, isVip: true },
  { name: 'proud of you', icon: '🎓', val: 19, isVip: false },
  { name: 'you did it', icon: '🍭', val: 19, isVip: false },
  { name: 'good job', icon: '👏', val: 19, isVip: false },
  { name: '飞扬的心', icon: '💖', val: 59, isVip: false },
  { name: '小熊蛋糕', icon: '🧸', val: 99, isVip: false },
  { name: '春日喵喵', icon: '🐱', val: 19, isVip: false },
  { name: '钥匙', icon: '🔑', val: 29, isVip: false },
  { name: '桃桃蛋糕', icon: '🍑', val: 39, isVip: false },
];

export const initialPosts: Post[] = [
  {
    id: 'post1',
    user: mockUsers[0], // Henry
    content: 'Another city, another bowl of noodles. Learning local food slang here!',
    contentTranslation: '又到一个不同的城市，又来一碗不同的面。在这里学习当地的美食黑话！',
    images: [
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=400'
    ],
    tags: ['wuhan', 'Noodle lover', 'Foodie'],
    likesCount: 123,
    commentsCount: 21,
    comments: [
      {
        id: 'c1',
        user: mockUsers[4], // lll
        content: 'If you have a chance, you can go to Chongqing and try Chongqing Xiao noodles. I think this is the best noodle in the world. 😋',
        time: '昨天 19:11',
        likes: 1,
        authorLiked: true,
      },
      {
        id: 'c2',
        user: mockUsers[2], // 馨馨
        content: 'Welcome to my hometown----QingHai. have you heard about the recent QingHai lake cycling race?',
        time: '昨天 19:15',
        likes: 0,
      },
      {
        id: 'c3',
        user: mockUsers[3], // 时君
        content: '过早要加份早酒，米酒蛋花 🥣😎',
        time: '昨天 19:30',
        likes: 2,
      },
      {
        id: 'c4',
        user: mockUsers[5], // Emily
        content: 'Those noodles look absolutely mouth-watering! Which noodle shop is this?',
        time: '12小时前',
        likes: 4,
      }
    ],
    gifts: [
      {
        id: 'gift_1',
        user: mockUsers[1], // 惡魔論
        giftName: '甜心威士忌',
        giftIcon: '🍹',
        coinValue: 499,
        timestamp: Date.now() - 3600000 * 72, // Thursday
        isValid: true,
      },
      {
        id: 'gift_2',
        user: mockUsers[1], // 惡魔論
        giftName: '星河魔法球',
        giftIcon: '🔮',
        coinValue: 69,
        timestamp: Date.now() - 3600000 * 24, // Yesterday
        isValid: true,
      },
      {
        id: 'gift_3',
        user: mockUsers[2], // pさん
        giftName: '深海星空',
        giftIcon: '🪐',
        coinValue: 60,
        timestamp: Date.now() - 3600000 * 48, // Saturday
        isValid: true,
      },
      {
        id: 'gift_4',
        user: mockUsers[1], // 惡魔論
        giftName: '荣誉勋章',
        giftIcon: '🏅',
        coinValue: 49,
        timestamp: Date.now() - 3600000 * 24, // Yesterday
        isValid: true,
      },
      {
        id: 'gift_5',
        user: mockUsers[1], // 惡魔论
        giftName: '荣誉勋章',
        giftIcon: '🏅',
        coinValue: 49,
        timestamp: Date.now() - 3600000 * 56, // Friday
        isValid: true,
      },
      {
        id: 'gift_6',
        user: mockUsers[1], // 惡魔論
        giftName: '乖乖企鹅',
        giftIcon: '🐧',
        coinValue: 30,
        timestamp: Date.now() - 3600000 * 24, // Yesterday
        isValid: true,
      },
      {
        id: 'gift_7',
        user: mockUsers[1], // 惡魔論
        giftName: '小黄船',
        giftIcon: '⛵',
        coinValue: 29,
        timestamp: Date.now() - 3600000 * 57, // Friday
        isValid: true,
      }
    ]
  },
  {
    id: 'post2',
    user: mockUsers[1], // Raevix
    content: '귀여운 만남. (^._.^) ﾉ',
    contentTranslation: '可爱的相遇。 (❀ˇ◡ˇ)',
    images: [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400'
    ],
    tags: ['cat', 'pet', 'seoul'],
    likesCount: 88,
    commentsCount: 5,
    comments: [
      {
        id: 'c2_1',
        user: mockUsers[0], // Henry
        content: 'So cute! Is it a street cat or your pet cat?',
        time: '今天 10:20',
        likes: 5,
      },
      {
        id: 'c2_2',
        user: mockUsers[3], // 时君
        content: '猫猫太可爱了！是在首尔的哪里拍的呀？',
        time: '今天 11:00',
        likes: 2,
      }
    ],
    gifts: [
      {
        id: 'g1_p2',
        user: mockUsers[3], // 时君
        giftName: '飞扬的心',
        giftIcon: '💖',
        coinValue: 59,
        timestamp: Date.now() - 600000, // 10 mins ago
        isValid: true,
      },
      {
        id: 'g2_p2',
        user: mockUsers[0], // Henry
        giftName: '这帖子绝了！',
        giftIcon: '👍',
        coinValue: 9,
        timestamp: Date.now() - 1200000, // 20 mins ago
        isValid: true,
      }
    ]
  },
  {
    id: 'post3',
    user: mockUsers[3], // 时君
    content: 'Just finished my evening jog. Beautiful sunset today in Kyoto! 🌇🏃‍♂️',
    contentTranslation: '刚刚结束了晚上的慢跑。今天京都的日落太美了！',
    images: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400'
    ],
    tags: ['kyoto', 'running', 'sunset'],
    likesCount: 45,
    commentsCount: 0,
    comments: [], // No comments yet - test empty comments condition
    gifts: [
      {
        id: 'g1_p3',
        user: mockUsers[5], // Emily
        giftName: '黄金舟',
        giftIcon: '⛵',
        coinValue: 299,
        timestamp: Date.now() - 3600000 * 5,
        isValid: true,
      }
    ]
  },
  {
    id: 'post4',
    user: mockUsers[2], // 馨馨
    content: 'Practice speaking English every day! Today’s topic: plans for the weekend.',
    contentTranslation: '每天练习英语口语！今天的课题：周末的计划。',
    images: [],
    tags: ['EnglishStudy', 'Speaking', 'DailyLife'],
    likesCount: 15,
    commentsCount: 1,
    comments: [
      {
        id: 'c4_1',
        user: mockUsers[5], // Emily
        content: 'I plan to read books and bake a banana cake!',
        time: '3小时前',
        likes: 1,
      }
    ],
    gifts: [] // No gifts yet - test no gifts condition
  }
];
