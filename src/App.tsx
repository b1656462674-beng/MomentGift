import React, { useState } from 'react';
import { initialPosts } from './data';
import { Post, GlobalConfig, Gift, Comment } from './types';
import PhoneSimulator from './components/PhoneSimulator';
import SettingsPanel from './components/SettingsPanel';
import { Sparkles, Gift as GiftIcon, Heart, BookOpen, Layers, MessageCircle } from 'lucide-react';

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
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* Header Bar */}
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 shrink-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/30 animate-pulse">
            <GiftIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-extrabold text-lg tracking-tight text-white">
                {config.currentLanguage === 'zh' ? 'Flow 礼物痕迹外显模拟器' : 'Flow Gift Trace Simulator'}
              </h1>
              <span className="bg-[#FF006E]/10 text-[#FF006E] text-[10px] px-2 py-0.5 rounded-full font-bold">
                PROTOTYPE
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {config.currentLanguage === 'zh' 
                ? '高保真还原帖子列表卡片第一行展示礼物痕迹、Top支持者计算、有效/失效候补机制' 
                : 'High-fidelity mockup for HelloTalk comment preview gift highlights, supporter rank, and fallback validation.'}
            </p>
          </div>
        </div>

        {/* Dynamic Stats Badges */}
        <div className="flex flex-wrap gap-2.5">
          <div className="bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl text-xs flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span className="text-slate-400">{config.currentLanguage === 'zh' ? '总开关:' : 'Master Switch:'}</span>
            <span className={`font-bold ${config.masterSwitch ? 'text-emerald-400' : 'text-rose-400'}`}>
              {config.masterSwitch ? 'ON' : 'OFF'}
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl text-xs flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-slate-400">{config.currentLanguage === 'zh' ? '当前Tab局部开关:' : 'Current Tab Switch:'}</span>
            <span className={`font-bold ${config.tabConfigs[currentTab] ? 'text-emerald-400' : 'text-rose-400'}`}>
              {config.tabConfigs[currentTab] ? 'ON' : 'OFF'}
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl text-xs flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-bounce"></span>
            <span className="text-slate-400">{config.currentLanguage === 'zh' ? '当前外显帖子数:' : 'Visible Traces:'}</span>
            <span className="font-bold text-amber-400 font-mono">
              {totalDisplayingGifts} / {posts.length}
            </span>
          </div>
        </div>
      </header>

      {/* Main Responsive Grid Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 items-stretch overflow-hidden">
        
        {/* Left Column: Phone Simulator Frame */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-2 rounded-3xl bg-slate-950/40 border border-slate-800/40 shadow-inner min-h-[600px]">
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

        {/* Right Column: Settings Panel Console */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <SettingsPanel
            config={config}
            onChangeConfig={setConfig}
            posts={posts}
            onSetGiftValidity={handleSetGiftValidity}
            onClearGifts={handleClearGifts}
            onResetPosts={handleResetPosts}
            currentTab={currentTab}
          />
        </div>
      </main>

      {/* Footer / Dev notes */}
      <footer className="border-t border-slate-800 bg-slate-950 py-3.5 px-6 text-center text-xs text-slate-500 shrink-0">
        <p>
          {config.currentLanguage === 'zh' 
            ? 'HelloTalk Client Mockup Applet © 2026. 交互式条件过滤器已全面配平，支持随时重置、极简送礼测试。' 
            : 'HelloTalk Client Mockup Applet © 2026. Interactive conditional filter is fully balanced, supports instant reset and quick gift tests.'}
        </p>
      </footer>
    </div>
  );
}
