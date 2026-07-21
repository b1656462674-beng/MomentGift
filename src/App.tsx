import React, { useState } from 'react';
import { initialPosts } from './data';
import { Post, GlobalConfig, Gift, Comment } from './types';
import PhoneSimulator from './components/PhoneSimulator';

export default function App() {
  const [posts, setPosts] = useState<Post[]>(() => JSON.parse(JSON.stringify(initialPosts)));
  
  // Feature Global Config
  const [config, setConfig] = useState<GlobalConfig>({
    masterSwitch: true,
    globalThreshold: 50, // Hardcoded threshold for valid gift trace display as requested
    tabConfigs: {
      recommend: true,  // Recommended feed - Switch ON by default
      latest: false,    // Latest feed - Switch OFF by default (to showcase tab-dependent visibilities!)
      help: true,       // Language Help - Switch ON by default
      selfie: true,     // Selfie - Switch ON by default
      nearby: false     // Nearby - Switch OFF by default
    },
    currentLanguage: 'zh'
  });

  const [currentTab, setCurrentTab] = useState('recommend');
  const [viewPostId, setViewPostId] = useState<string | null>(null);
  const [showGiftListOnDetail, setShowGiftListOnDetail] = useState(false);

  // Send a gift simulation
  const handleSendGift = (postId: string, newGift: Omit<Gift, 'id'>) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          const giftWithId: Gift = {
            ...newGift,
            id: 'g_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4)
          };
          return {
            ...post,
            gifts: [...post.gifts, giftWithId]
          };
        }
        return post;
      })
    );
  };

  // Add Comment simulation
  const handleAddComment = (postId: string, content: string) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          const newComment: Comment = {
            id: 'c_' + Date.now(),
            user: {
              id: 'u_visitor',
              name: config.currentLanguage === 'zh' ? '我 (You)' : 'Me (You)',
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
              gender: 'female',
              nativeLang: 'CN',
              learningLang: 'EN'
            },
            content,
            time: config.currentLanguage === 'zh' ? '刚刚' : 'Just now',
            likes: 0
          };
          return {
            ...post,
            commentsCount: post.commentsCount + 1,
            comments: [...post.comments, newComment]
          };
        }
        return post;
      })
    );
  };

  // Toggle user follow
  const handleToggleFollow = (userId: string) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        const updatedUser = { ...post.user };
        if (updatedUser.id === userId) {
          updatedUser.isFollowing = !updatedUser.isFollowing;
        }
        
        const updatedComments = post.comments.map(comment => {
          if (comment.user.id === userId) {
            return {
              ...comment,
              user: { ...comment.user, isFollowing: !comment.user.isFollowing }
            };
          }
          return comment;
        });

        const updatedGifts = post.gifts.map(gift => {
          if (gift.user.id === userId) {
            return {
              ...gift,
              user: { ...gift.user, isFollowing: !gift.user.isFollowing }
            };
          }
          return gift;
        });

        return {
          ...post,
          user: updatedUser,
          comments: updatedComments,
          gifts: updatedGifts
        };
      })
    );
  };

  // Modify specific gift validity (for requirement: "最高价值记录失效后，重新计算并展示下一条满足门槛的有效记录；没有满足门槛的记录时不展示。")
  const handleSetGiftValidity = (postId: string, giftId: string, isValid: boolean) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            gifts: post.gifts.map(gift => {
              if (gift.id === giftId) {
                return { ...gift, isValid };
              }
              return gift;
            })
          };
        }
        return post;
      })
    );
  };

  // Clear all gifts for a post
  const handleClearGifts = (postId: string) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          return { ...post, gifts: [] };
        }
        return post;
      })
    );
  };

  // Reset entire posts data to initial mockup
  const handleResetPosts = () => {
    setPosts(JSON.parse(JSON.stringify(initialPosts)));
  };

  // Dynamic status counts for topbar stats
  const totalDisplayingGifts = posts.filter(p => {
    const validGifts = p.gifts.filter(g => g.isValid);
    if (validGifts.length === 0) return false;
    const topGift = [...validGifts].sort((a,b) => {
      if (b.coinValue !== a.coinValue) return b.coinValue - a.coinValue;
      return b.timestamp - a.timestamp;
    })[0];
    return config.masterSwitch && (config.tabConfigs[currentTab] ?? false) && topGift.coinValue >= config.globalThreshold;
  }).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Centered Phone Simulator Container */}
      <div className="w-full max-w-md h-full max-h-[92vh] flex items-center justify-center">
        <PhoneSimulator
          posts={posts}
          config={config}
          onSendGift={handleSendGift}
          onAddComment={handleAddComment}
          onToggleFollow={handleToggleFollow}
          onRefreshData={handleResetPosts}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          viewPostId={viewPostId}
          setViewPostId={setViewPostId}
          showGiftListOnDetail={showGiftListOnDetail}
          setShowGiftListOnDetail={setShowGiftListOnDetail}
        />
      </div>
    </div>
  );
}
