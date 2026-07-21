import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Bell, Edit, Heart, MessageCircle, Share2, Languages, 
  ArrowLeft, MoreHorizontal, Send, Sparkles, AlertCircle, RefreshCw,
  Gift, Trophy, Clock, CheckCircle2, ChevronRight, User as UserIcon,
  ThumbsUp, Smile, Mic, Upload, X
} from 'lucide-react';
import { Post, Comment, User, Gift as GiftType, GlobalConfig } from '../types';
import { mockGiftsList, mockUsers } from '../data';

interface PhoneSimulatorProps {
  posts: Post[];
  config: GlobalConfig;
  onSendGift: (postId: string, gift: Omit<GiftType, 'id'>) => void;
  onAddComment: (postId: string, content: string) => void;
  onToggleFollow: (userId: string) => void;
  onRefreshData: () => void;
  currentTab: string;
  setCurrentTab: (tabId: string) => void;
  viewPostId: string | null;
  setViewPostId: (postId: string | null) => void;
  showGiftListOnDetail: boolean;
  setShowGiftListOnDetail: (show: boolean) => void;
}

export default function PhoneSimulator({
  posts,
  config,
  onSendGift,
  onAddComment,
  onToggleFollow,
  onRefreshData,
  currentTab,
  setCurrentTab,
  viewPostId,
  setViewPostId,
  showGiftListOnDetail,
  setShowGiftListOnDetail
}: PhoneSimulatorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [giftModalPostId, setGiftModalPostId] = useState<string | null>(null);
  
  // Custom Gift Sender Form state
  const [giftSenderName, setGiftSenderName] = useState('小华 (Study Partner)');
  const [giftSenderAvatar, setGiftSenderAvatar] = useState(mockUsers[3].avatar);
  const [selectedGiftIndex, setSelectedGiftIndex] = useState(3); // Default Spaceship
  const [giftCoinOverride, setGiftCoinOverride] = useState<string>('');
  const [giftStatus, setGiftStatus] = useState<boolean>(true);
  const [activeGiftTab, setActiveGiftTab] = useState<'gift' | 'sent' | 'bag'>('gift');
  const [showDetailTranslation, setShowDetailTranslation] = useState(false);

  // Filter posts based on search query
  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchQuery 
      ? post.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (post.contentTranslation && post.contentTranslation.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.user.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesSearch;
  });

  const activePost = posts.find(p => p.id === viewPostId);

  // Pull to refresh simulation
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      onRefreshData();
      setIsRefreshing(false);
    }, 800);
  };

  // Helper to calculate top gift for a post
  const getTopGift = (post: Post): GiftType | null => {
    const validGifts = post.gifts.filter(g => g.isValid);
    if (validGifts.length === 0) return null;
    
    // Sort logic: 
    // 1. By coin value desc (non-cumulative)
    // 2. By timestamp desc (most recent first)
    return [...validGifts].sort((a, b) => {
      if (b.coinValue !== a.coinValue) {
        return b.coinValue - a.coinValue;
      }
      return b.timestamp - a.timestamp;
    })[0];
  };

  // Helper to check if a post meets the gift trace display conditions
  const isGiftTraceVisible = (post: Post, tabId: string): boolean => {
    if (!config.masterSwitch) return false;
    
    const isTabEnabled = config.tabConfigs[tabId] ?? false;
    if (!isTabEnabled) return false;

    const topGift = getTopGift(post);
    if (!topGift) return false;

    return topGift.coinValue >= config.globalThreshold;
  };

  // Handle gift submission
  const handleSendGiftSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!giftModalPostId) return;

    const post = posts.find(p => p.id === giftModalPostId);
    if (!post) return;

    const selectedGiftPreset = mockGiftsList[selectedGiftIndex];
    if (!selectedGiftPreset) return;

    // "不要展示送礼人头像，谁的帖文就是送给谁的！送礼人昵称也是帖主昵称"
    const mockSender: User = {
      id: post.user.id,
      name: post.user.name,
      avatar: '', // Don't show sender avatar as requested
      gender: post.user.gender,
      nativeLang: post.user.nativeLang,
      learningLang: post.user.learningLang
    };

    onSendGift(giftModalPostId, {
      user: mockSender,
      giftName: selectedGiftPreset.name,
      giftIcon: selectedGiftPreset.icon,
      coinValue: selectedGiftPreset.val,
      timestamp: Date.now(),
      isValid: true
    });

    setGiftModalPostId(null);
  };

  const handleTraceClick = (post: Post) => {
    setViewPostId(post.id);
    setShowGiftListOnDetail(true); // Open Gift list page directly
  };

  return (
    <div className="relative w-full max-w-[410px] h-[820px] bg-slate-900 rounded-[48px] p-3 shadow-2xl border-4 border-slate-800 flex flex-col overflow-hidden" id="phone-container">
      {/* Phone Camera Notch */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50 flex items-center justify-center">
        <div className="w-3 h-3 bg-slate-800 rounded-full mr-2"></div>
        <div className="w-12 h-1 bg-slate-900 rounded-full"></div>
      </div>

      {/* Screen Container */}
      <div className="w-full h-full bg-[#F4F6F9] rounded-[38px] overflow-hidden flex flex-col relative text-slate-800 select-none">
        
        {/* Status Bar */}
        <div className="h-11 bg-white px-6 pt-5 flex justify-between items-center text-xs font-semibold text-slate-700 z-40">
          <span>19:11</span>
          <div className="flex items-center space-x-1.5">
            <span>5G</span>
            <div className="w-5 h-2.5 border border-slate-600 rounded-sm p-0.5 flex items-center">
              <div className="h-full w-4/5 bg-slate-700 rounded-2xs"></div>
            </div>
          </div>
        </div>

        {/* Screen Content Switcher */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          <AnimatePresence mode="wait">
            {!viewPostId ? (
              // FEED VIEW
              <motion.div 
                key="feed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col overflow-hidden"
              >
                {/* Search Header */}
                <div className="bg-white px-4 pb-3 pt-1 flex items-center justify-between border-b border-slate-100 space-x-2">
                  <div className="p-1 text-slate-500 hover:bg-slate-50 rounded-full">
                    <Trophy className="w-5 h-5 text-indigo-500" />
                  </div>
                  
                  {/* Search bar matching screenshot */}
                  <div className="flex-1 bg-slate-100 rounded-full px-3 py-1.5 flex items-center space-x-2 text-slate-500 text-sm">
                    <Search className="w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="绕口令挑战" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none outline-none text-xs w-full text-slate-800 placeholder-slate-400"
                    />
                  </div>

                  <div className="flex items-center space-x-1 text-slate-500">
                    <button className="p-1.5 hover:bg-slate-100 rounded-full">
                      <Bell className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 hover:bg-slate-100 rounded-full">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tabs matching screenshot */}
                <div className="bg-white px-3 py-2 flex items-center justify-between border-b border-slate-100">
                  <div className="flex space-x-1 overflow-x-auto scrollbar-none py-1">
                    {[
                      { id: 'latest', cn: '最新', en: 'Latest' },
                      { id: 'recommend', cn: '推荐', en: 'Recommend' },
                      { id: 'help', cn: '互助', en: 'Help' },
                      { id: 'selfie', cn: '自拍', en: 'Selfie' },
                      { id: 'nearby', cn: '附近', en: 'Nearby' }
                    ].map(tab => {
                      const isActive = currentTab === tab.id;
                      const hasSwitch = config.tabConfigs[tab.id];
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setCurrentTab(tab.id)}
                          className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                            isActive 
                              ? 'bg-[#3F37C9]/10 text-[#3F37C9] scale-105' 
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <span>{config.currentLanguage === 'zh' ? tab.cn : tab.en}</span>
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Settings filter button */}
                  <button onClick={handleRefresh} className="p-1 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-400 transition-transform active:scale-95 flex items-center justify-center">
                    <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#3F37C9]' : ''}`} />
                  </button>
                </div>

                {/* Pull-to-refresh Indicator */}
                {isRefreshing && (
                  <div className="bg-indigo-50 py-2 flex items-center justify-center text-xs text-[#3F37C9] font-medium space-x-2 animate-pulse">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>{config.currentLanguage === 'zh' ? '正在刷新帖子...' : 'Refreshing posts...'}</span>
                  </div>
                )}

                {/* Post List */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin">
                  {filteredPosts.length === 0 ? (
                    <div className="py-12 text-center text-slate-400 text-sm flex flex-col items-center space-y-2">
                      <AlertCircle className="w-8 h-8 text-slate-300" />
                      <span>{config.currentLanguage === 'zh' ? '没有匹配的帖子' : 'No matching posts'}</span>
                    </div>
                  ) : (
                    filteredPosts.map(post => {
                      const topGift = getTopGift(post);
                      const showGiftTrace = isGiftTraceVisible(post, currentTab);
                      
                      // Comments to show in preview
                      // Note: Gift trace takes up EXACTLY ONE line, reducing the remaining space for normal comments
                      // Let's assume a maximum of 3 lines in the preview.
                      const maxPreviewLines = 3;
                      const hasTraceLine = showGiftTrace;
                      const normalCommentsLimit = hasTraceLine ? maxPreviewLines - 1 : maxPreviewLines;
                      const previewComments = post.comments.slice(0, normalCommentsLimit);

                      return (
                        <div 
                          key={post.id} 
                          onClick={() => {
                            setViewPostId(post.id);
                            setShowGiftListOnDetail(false);
                          }}
                          className="bg-white rounded-2xl shadow-sm p-4 space-y-3 border border-slate-100 relative cursor-pointer hover:border-slate-200 transition-all"
                        >
                          
                          {/* Post Header */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                              <div>
                                <div className="flex items-center space-x-1.5">
                                  <span className="font-bold text-sm text-slate-900">{post.user.name}</span>
                                  {post.user.gender === 'male' ? (
                                    <span className="text-[#3A86C8] font-bold text-xs">♂</span>
                                  ) : (
                                    <span className="text-[#F15BB5] font-bold text-xs">♀</span>
                                  )}
                                </div>
                                <div className="text-[10px] font-semibold text-slate-400 flex items-center space-x-1 mt-0.5">
                                  <span className="bg-emerald-50 text-emerald-600 px-1 rounded-sm">{post.user.nativeLang}</span>
                                  <span>⇌</span>
                                  <span className="bg-indigo-50 text-indigo-600 px-1 rounded-sm">{post.user.learningLang}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-1.5">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleFollow(post.user.id);
                                }}
                                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                  post.user.isFollowing 
                                    ? 'bg-slate-100 text-slate-500' 
                                    : 'bg-[#3F37C9] text-white hover:bg-[#302B9B]'
                                }`}
                              >
                                {post.user.isFollowing 
                                  ? (config.currentLanguage === 'zh' ? '已关注' : 'Following') 
                                  : (config.currentLanguage === 'zh' ? '关注' : 'Follow')}
                              </button>
                              <button 
                                onClick={(e) => e.stopPropagation()}
                                className="text-slate-400 hover:text-slate-600 p-1"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Post Body Text */}
                          <div className="space-y-1">
                            <p className="text-sm text-slate-800 leading-relaxed font-sans">{post.content}</p>
                            {post.contentTranslation && (
                              <div className="flex items-start space-x-1 mt-1 bg-slate-50/80 p-2 rounded-lg border-l-2 border-indigo-200">
                                <Languages className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                                <p className="text-xs text-slate-600 font-sans italic">{post.contentTranslation}</p>
                              </div>
                            )}
                          </div>

                          {/* Post Attachments */}
                          {post.images.length > 0 && (
                            <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden max-h-[140px]">
                              {post.images.map((img, idx) => (
                                <img key={idx} src={img} alt="Post content" className="w-full h-full object-cover min-h-[90px] max-h-[140px] hover:scale-105 transition-transform duration-300" />
                              ))}
                            </div>
                          )}

                          {/* Post Tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {post.tags.map((tag, idx) => (
                              <span key={idx} className="bg-[#3F37C9]/5 text-[#3F37C9] text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                                #{tag}
                              </span>
                            ))}
                          </div>

                          {/* Action Bar */}
                          <div className="flex items-center justify-between border-t border-b border-slate-50 py-2.5 text-slate-400 text-xs">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="flex items-center space-x-1.5 hover:text-[#FF006E] transition-colors"
                            >
                              <Heart className="w-4 h-4" />
                              <span>{post.likesCount}</span>
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setViewPostId(post.id);
                                setShowGiftListOnDetail(false);
                              }}
                              className="flex items-center space-x-1.5 hover:text-indigo-500 transition-colors"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>{post.commentsCount}</span>
                            </button>
                            
                            {/* Send Gift Action (Icon Only, NO Text labels as requested) */}
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setGiftModalPostId(post.id);
                              }}
                              className="flex items-center justify-center p-1 hover:text-amber-500 transition-colors rounded-full hover:bg-amber-50"
                              title={config.currentLanguage === 'zh' ? '送礼' : 'Gift'}
                            >
                              <Gift className="w-4 h-4" />
                            </button>
                            
                            <button 
                              onClick={(e) => e.stopPropagation()}
                              className="hover:text-slate-600 p-1"
                            >
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Comment Preview Area with Gift Trace on FIRST LINE */}
                          <div className="bg-[#F8FAFC] rounded-xl p-3 space-y-2 text-xs border border-slate-100">
                            
                            {/* LINE 1: Gift Trace if enabled */}
                            {showGiftTrace && topGift && (
                              <div 
                                id={`gift-trace-${post.id}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleTraceClick(post);
                                }}
                                className="flex items-center justify-between py-1 px-1 text-slate-700 hover:bg-[#3F37C9]/5 rounded-lg cursor-pointer transition-all"
                              >
                                <span className="truncate text-[11px] leading-tight text-slate-600 font-medium">
                                  {config.currentLanguage === 'zh' ? (
                                    <>
                                      <strong className="text-[#7B2CBF] font-extrabold">{topGift.user.name}</strong> 送出了「{topGift.giftName}」，成为帖文的top1支持者
                                    </>
                                  ) : (
                                    <>
                                      <strong className="text-[#7B2CBF] font-extrabold">{topGift.user.name}</strong> sent 「{topGift.giftName}」, becoming the top 1 supporter of the post
                                    </>
                                  )}
                                </span>
                              </div>
                            )}

                            {/* Remaining Lines: Normal Comments */}
                            {previewComments.length > 0 ? (
                              <div className="space-y-1.5">
                                {previewComments.map(comment => (
                                  <div key={comment.id} className="flex items-start text-slate-600 space-x-1.5 overflow-hidden">
                                    <span className="font-bold text-slate-700 shrink-0">{comment.user.name}:</span>
                                    <span className="truncate text-slate-600 font-sans">{comment.content}</span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              // If there are no comments and no gift trace, don't show the box or show a subtle placeholder
                              !showGiftTrace && (
                                <span className="text-slate-400 italic text-[11px] block text-center py-1">
                                  {config.currentLanguage === 'zh' ? '暂无评论，点击发表第一条评论' : 'No comments yet. Write the first!'}
                                </span>
                              )
                            )}

                            {/* View All Comments Link */}
                            {post.comments.length > previewComments.length && (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setViewPostId(post.id);
                                  setShowGiftListOnDetail(false);
                                }}
                                className="text-slate-400 font-semibold hover:text-[#3F37C9] pt-1 text-[11px] block transition-colors"
                              >
                                {config.currentLanguage === 'zh' 
                                  ? `查看全部${post.comments.length}条评论` 
                                  : `View all ${post.comments.length} comments`}
                              </button>
                            )}
                          </div>

                        </div>
                      );
                    })
                  )}
                </div>

                {/* Bottom Navigation matching screenshot */}
                <div className="bg-white border-t border-slate-100 px-4 py-2 flex justify-between items-center text-[10px] text-slate-400 z-40 shrink-0">
                  <button className="flex flex-col items-center space-y-0.5 text-[#3F37C9] relative">
                    <div className="relative">
                      <span className="text-base">💬</span>
                      <span className="absolute -top-1.5 -right-2.5 bg-rose-500 text-white text-[8px] px-1 rounded-full scale-90 font-mono">
                        99+
                      </span>
                    </div>
                    <span className="font-bold">HelloTalk</span>
                  </button>
                  <button className="flex flex-col items-center space-y-0.5 hover:text-slate-700">
                    <span className="text-base">👥</span>
                    <span>{config.currentLanguage === 'zh' ? '找伙伴' : 'Partners'}</span>
                  </button>
                  <button className="flex flex-col items-center space-y-0.5 hover:text-slate-700">
                    <span className="text-base">🪐</span>
                    <span>{config.currentLanguage === 'zh' ? '动态' : 'Moments'}</span>
                  </button>
                  <button className="flex flex-col items-center space-y-0.5 hover:text-slate-700">
                    <span className="text-base">🎙️</span>
                    <span>{config.currentLanguage === 'zh' ? '语聊/直播' : 'Live'}</span>
                  </button>
                  <button className="flex flex-col items-center space-y-0.5 hover:text-slate-700">
                    <span className="text-base">👤</span>
                    <span>{config.currentLanguage === 'zh' ? '我' : 'Me'}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              
              // POST DETAIL VIEW
              <motion.div 
                key="detail"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="flex-1 bg-[#F4F6F9] flex flex-col overflow-hidden relative"
              >
                {/* Detail Header */}
                <div className="bg-white px-4 pb-3 pt-3 flex items-center justify-between border-b border-slate-100 shrink-0">
                  <button 
                    onClick={() => {
                      setViewPostId(null);
                      setShowGiftListOnDetail(false);
                    }}
                    className="p-1 hover:bg-slate-50 rounded-full text-slate-700 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
                  </button>
                  <span className="font-bold text-base text-slate-900">
                    {config.currentLanguage === 'zh' ? '详情' : 'Detail'}
                  </span>
                  <button className="p-1 hover:bg-slate-50 rounded-full text-slate-700">
                    <MoreHorizontal className="w-5 h-5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto p-0 space-y-0 scrollbar-none pb-20 bg-[#F4F6F9]">
                  {activePost && (
                    <>
                      {/* Original Post Card */}
                      <div className="bg-white p-4 space-y-3.5 border-b border-slate-100">
                        {/* User info */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img src={activePost.user.avatar} alt={activePost.user.name} className="w-11 h-11 rounded-full object-cover border border-slate-100" />
                            <div>
                              <div className="flex items-center space-x-1.5">
                                <span className="font-bold text-sm text-slate-900">{activePost.user.name}</span>
                                {activePost.user.gender === 'male' ? (
                                  <span className="text-[#3A86C8] font-bold text-xs">♂</span>
                                ) : (
                                  <span className="text-[#F15BB5] font-bold text-xs">♀</span>
                                )}
                              </div>
                              <div className="text-[10px] font-semibold text-slate-400 flex items-center space-x-1 mt-0.5">
                                <span className="bg-emerald-50 text-emerald-600 px-1 rounded-sm">{activePost.user.nativeLang}</span>
                                <span>⇌</span>
                                <span className="bg-indigo-50 text-indigo-600 px-1 rounded-sm">{activePost.user.learningLang}</span>
                                <span className="mx-1">•</span>
                                <span>06/27</span>
                              </div>
                            </div>
                          </div>
                          
                          <button 
                            onClick={() => onToggleFollow(activePost.user.id)}
                            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                              activePost.user.isFollowing 
                                ? 'bg-slate-100 text-slate-500' 
                                : 'bg-[#3F37C9] text-white hover:bg-[#302B9B]'
                            }`}
                          >
                            {activePost.user.isFollowing 
                              ? (config.currentLanguage === 'zh' ? '已关注' : 'Following') 
                              : (config.currentLanguage === 'zh' ? '关注' : 'Follow')}
                          </button>
                        </div>

                        {/* Content text */}
                        <div className="space-y-1">
                          <p className="text-sm text-slate-800 leading-relaxed font-sans">{activePost.content}</p>
                          {(activePost.contentTranslation || showDetailTranslation) && (
                            <div className="flex items-start space-x-1.5 mt-2 bg-[#F8FAFC] p-2.5 rounded-lg border-l-2 border-[#3F37C9]/40">
                              <Languages className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                              <p className="text-xs text-slate-600 font-sans italic">
                                {activePost.contentTranslation || 'This is the translated text of the original post.'}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Images */}
                        {activePost.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden max-h-[160px]">
                            {activePost.images.map((img, idx) => (
                              <img key={idx} src={img} alt="Post content" className="w-full h-full object-cover min-h-[100px] max-h-[160px] hover:scale-105 transition-transform duration-300" />
                            ))}
                          </div>
                        )}

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {activePost.tags.map((tag, idx) => (
                            <span key={idx} className="bg-[#3F37C9]/5 text-[#3F37C9] text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Action buttons list (Matches screenshot 1) */}
                        <div id="post-action-bar" className="flex items-center justify-between border-t border-b border-slate-100 py-3 text-slate-400 text-xs px-2">
                          <div className="flex items-center space-x-6">
                            <button id="btn-like-action" className="flex items-center space-x-2 hover:text-[#FF006E] transition-colors text-slate-500">
                              <ThumbsUp className="w-5 h-5 text-[#3F37C9] fill-[#3F37C9]/10" />
                              <span className="font-bold text-[#3F37C9] text-sm">{activePost.likesCount || 725}</span>
                            </button>
                            <button id="btn-comment-action" className="flex items-center space-x-2 hover:text-indigo-500 transition-colors text-slate-500">
                              <MessageCircle className="w-5 h-5" />
                              <span className="font-bold text-slate-600 text-sm">{activePost.commentsCount || 176}</span>
                            </button>
                          </div>
                          <div className="flex items-center space-x-6">
                            <button 
                              id="btn-translate-action"
                              onClick={() => setShowDetailTranslation(!showDetailTranslation)}
                              className={`hover:text-emerald-500 transition-colors p-1 rounded-full ${showDetailTranslation ? 'text-emerald-500' : 'text-slate-500'}`}
                              title={config.currentLanguage === 'zh' ? '翻译' : 'Translate'}
                            >
                              <Languages className="w-5 h-5" />
                            </button>
                            <button 
                              id="btn-gift-action"
                              onClick={() => setGiftModalPostId(activePost.id)}
                              className="hover:text-amber-500 transition-colors text-slate-500 p-1 rounded-full"
                              title={config.currentLanguage === 'zh' ? '送礼' : 'Gift'}
                            >
                              <Gift className="w-5 h-5" />
                            </button>
                            <button 
                              id="btn-share-action"
                              className="hover:text-slate-600 transition-colors text-slate-500 p-1 rounded-full"
                              title={config.currentLanguage === 'zh' ? '分享' : 'Share'}
                            >
                              <Upload className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        {/* Liked list avatars (with gift badges) */}
                        <div 
                          id="post-likers-section"
                          onClick={() => setShowGiftListOnDetail(true)}
                          className="flex items-center justify-between text-xs text-slate-400 py-3 cursor-pointer hover:bg-slate-50/50 -mx-1 px-1 rounded-xl transition-all"
                        >
                          <div className="flex -space-x-1.5 overflow-hidden py-0.5">
                            {mockUsers.slice(0, 7).map((u, idx) => {
                              // Let's make some users show a gift badge overlay (e.g. index 0, 1, 2, 4)
                              const showGiftBadge = idx === 0 || idx === 1 || idx === 2 || idx === 4 || idx === 5;
                              return (
                                <div key={u.id} className="relative inline-block">
                                  <img 
                                    className="h-7 w-7 rounded-full ring-2 ring-white object-cover" 
                                    src={u.avatar} 
                                    alt={u.name} 
                                  />
                                  {showGiftBadge && (
                                    <span className="absolute -bottom-1 -right-1 bg-[#FF006E] text-[7px] text-white rounded-full w-4 h-4 flex items-center justify-center border border-white font-bold leading-none scale-[0.8]">
                                      🎁
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          <span className="hover:text-slate-600 font-bold text-[#3F37C9] flex items-center space-x-1 text-sm">
                            <span>{activePost.likesCount + activePost.gifts.filter(g => g.isValid).length} {config.currentLanguage === 'zh' ? '点赞' : 'Likes'}</span>
                            <span className="text-slate-400 font-normal text-base leading-none">&gt;</span>
                          </span>
                        </div>
                      </div>

                      {/* Division Gray Bar matching HelloTalk layout */}
                      <div className="h-2 bg-[#F4F6F9] w-full"></div>

                      {/* Comments Section */}
                      <div className="bg-white p-4 space-y-3.5">
                        <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                          <span className="font-bold text-sm text-slate-800">
                            {config.currentLanguage === 'zh' ? `评论(${activePost.comments.length})` : `Comments(${activePost.comments.length})`}
                          </span>
                        </div>

                        {activePost.comments.length === 0 ? (
                          <p className="text-center text-xs text-slate-400 py-8 italic">
                            {config.currentLanguage === 'zh' ? '还没有人评论，快来抢沙发吧~' : 'No comments yet. Be the first!'}
                          </p>
                        ) : (
                          <div className="space-y-4">
                            {activePost.comments.map(comment => (
                              <div key={comment.id} className="flex items-start space-x-3 text-xs border-b border-slate-50 pb-3 last:border-b-0 last:pb-0">
                                <div className="relative">
                                  <img src={comment.user.avatar} alt={comment.user.name} className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-100" />
                                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-white border border-slate-100 rounded-full flex items-center justify-center text-[8px] leading-none select-none shadow-2xs">
                                    {comment.user.nativeLang === 'CN' ? '🇨🇳' : comment.user.nativeLang === 'EN' ? '🇺🇸' : comment.user.nativeLang === 'JP' ? '🇯🇵' : '🌐'}
                                  </span>
                                </div>
                                <div className="flex-1 space-y-1">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-1.5">
                                      <span className="font-bold text-slate-900">{comment.user.name}</span>
                                      <span className="text-[9px] text-slate-400 bg-slate-100 px-1 rounded-sm">{comment.user.nativeLang}</span>
                                    </div>
                                  </div>
                                  <p className="text-slate-700 leading-relaxed font-sans">{comment.content}</p>
                                  
                                  {/* Comment Footer row matching high-fidelity layout */}
                                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1.5">
                                    <div className="flex items-center space-x-2.5">
                                      <span>{comment.time || '昨天'}</span>
                                      {comment.authorLiked && (
                                        <span className="bg-pink-50 text-pink-500 font-semibold px-1 rounded-sm text-[8px] border border-pink-100/60 leading-none py-0.5">
                                          {config.currentLanguage === 'zh' ? '作者赞过' : 'Liked by author'}
                                        </span>
                                      )}
                                      <button className="text-slate-400 hover:text-indigo-600 transition-colors p-0.5">
                                        <Languages className="w-3.5 h-3.5" />
                                      </button>
                                    </div>

                                    <button className="flex items-center space-x-1 hover:text-[#FF006E] transition-colors">
                                      <ThumbsUp className="w-3.5 h-3.5 stroke-[2]" />
                                      <span className="font-medium">{comment.likes || 1}</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Bottom Comment Input bar */}
                <div className="absolute bottom-0 inset-x-0 bg-white border-t border-slate-100 px-4 py-3 flex items-center justify-between shrink-0 z-40 space-x-3">
                  <div className="flex-1 relative flex items-center">
                    <input 
                      type="text" 
                      placeholder={config.currentLanguage === 'zh' ? '添加评论' : 'Add comment'}
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && commentInput.trim() && activePost) {
                          onAddComment(activePost.id, commentInput);
                          setCommentInput('');
                        }
                      }}
                      className="w-full bg-[#F5F6F8] rounded-full pl-4 pr-10 py-2.5 text-xs text-slate-800 outline-none border border-transparent focus:border-indigo-300 font-medium"
                    />
                    {commentInput.trim() && (
                      <button 
                        onClick={() => {
                          if (activePost) {
                            onAddComment(activePost.id, commentInput);
                            setCommentInput('');
                          }
                        }}
                        className="absolute right-3 text-[#3F37C9] hover:text-indigo-800 transition-colors"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center space-x-3 text-slate-500 shrink-0">
                    <button className="hover:text-[#3F37C9] transition-colors p-1">
                      <Smile className="w-5 h-5 text-slate-600" />
                    </button>
                    <button className="hover:text-[#3F37C9] transition-colors p-1">
                      <Languages className="w-5 h-5 text-slate-600" />
                    </button>
                    <button className="hover:text-[#3F37C9] transition-colors p-1">
                      <Mic className="w-5 h-5 text-slate-600" />
                    </button>
                  </div>
                </div>

                {/* 帖文礼物榜 (送礼或点赞) OVERLAY bottom sheet */}
                <AnimatePresence>
                  {showGiftListOnDetail && activePost && (
                    <motion.div 
                      id="gifts-or-likes-overlay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 z-50 flex flex-col justify-end"
                      onClick={() => setShowGiftListOnDetail(false)}
                    >
                      {/* Bottom Sheet Box */}
                      <motion.div 
                        id="gifts-or-likes-sheet"
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                        className="bg-white rounded-t-[32px] h-[85%] flex flex-col overflow-hidden text-slate-800 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Sheet Header matching screenshot 2 */}
                        <div className="px-4 py-4 flex items-center justify-between border-b border-slate-100 shrink-0 bg-white">
                          <button 
                            id="btn-back-gifts-list"
                            onClick={() => setShowGiftListOnDetail(false)}
                            className="p-1.5 hover:bg-slate-100 rounded-full text-slate-700 transition-colors"
                          >
                            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
                          </button>
                          <h3 className="font-extrabold text-base text-slate-900 tracking-tight">
                            {config.currentLanguage === 'zh' ? '送礼或点赞' : 'Gifts or Likes'}
                          </h3>
                          <div className="w-7 h-7 bg-pink-50 border border-pink-100 rounded-full flex items-center justify-center text-pink-500 cursor-pointer hover:scale-105 active:scale-95 transition-all">
                            <Sparkles className="w-4 h-4 fill-pink-500" />
                          </div>
                        </div>

                        {/* Leaderboard content */}
                        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-0.5 divide-y divide-slate-100 scrollbar-thin">
                          {activePost.gifts.filter(g => g.isValid).length === 0 ? (
                            <div className="text-center py-20 text-slate-400">
                              <Gift className="w-8 h-8 mx-auto mb-2 opacity-30 animate-bounce" />
                              <p className="text-xs italic">
                                {config.currentLanguage === 'zh' ? '暂无送礼或点赞记录' : 'No support records found'}
                              </p>
                            </div>
                          ) : (
                            // Render high-fidelity list matching screenshot 2
                            [...activePost.gifts.filter(g => g.isValid)]
                              .sort((a, b) => {
                                if (b.coinValue !== a.coinValue) {
                                  return b.coinValue - a.coinValue;
                                }
                                return b.timestamp - a.timestamp; // Tied: latest first
                              })
                              .map((gift, idx) => {
                                // Match exact users & times from screenshot 2
                                const screenshotTimes = ['星期四 23:07', '昨天 23:04', '星期六 01:15', '昨天 23:04', '星期五 23:22', '昨天 23:04', '星期五 23:21'];
                                const itemTime = screenshotTimes[idx % screenshotTimes.length];
                                
                                // Check user details
                                const isDemon = gift.user.name === '惡魔論';
                                const isP = gift.user.name === 'pさん';
                                
                                return (
                                  <div 
                                    key={gift.id} 
                                    className="flex items-center justify-between py-3.5 bg-white transition-all hover:bg-slate-50/50"
                                  >
                                    <div className="flex items-center space-x-3.5">
                                      {/* Avatar with beautiful double rings if top supporter or 惡魔論 */}
                                      <div className="relative shrink-0 my-0.5">
                                        {isDemon && (
                                          <div className="absolute inset-0 rounded-full border border-pink-400 scale-[1.15] opacity-80" />
                                        )}
                                        <img 
                                          src={gift.user.avatar} 
                                          alt={gift.user.name} 
                                          className="w-11 h-11 rounded-full object-cover border border-slate-100" 
                                        />
                                        {/* National Flag Emblem at the bottom left */}
                                        <span className="absolute -bottom-1 -left-1 w-4 h-4 bg-white border border-slate-150 rounded-full flex items-center justify-center text-[10px] leading-none select-none shadow-xs">
                                          {gift.user.nativeLang.includes('CN') ? '🇨🇳' : gift.user.nativeLang.includes('JP') ? '🇯🇵' : gift.user.nativeLang.includes('EN') ? '🇺🇸' : '🌐'}
                                        </span>
                                      </div>

                                      {/* Supporter details */}
                                      <div className="space-y-0.5">
                                        <div className="flex items-center space-x-1.5 flex-wrap">
                                          <span className="font-extrabold text-[14px] text-slate-900 tracking-tight">{gift.user.name}</span>
                                          
                                          {/* Custom Badges matching Screenshot 2 */}
                                          {isDemon && (
                                            <>
                                              {/* Rabbit VIP Badge */}
                                              <span className="bg-gradient-to-r from-[#FF9EAE] to-[#FF6B8B] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full leading-none flex items-center space-x-0.5 select-none">
                                                <span>🐰</span> <span className="font-mono scale-[0.85]">VIP</span>
                                              </span>
                                              {/* Level Badge */}
                                              <span className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white text-[7px] font-black px-1 py-0.5 rounded-sm flex items-center space-x-0.5 leading-none select-none">
                                                <span>💎</span> <span>29</span>
                                              </span>
                                            </>
                                          )}

                                          {isP && (
                                            /* Orange VIP Badge */
                                            <span className="bg-[#FF9F1C] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-md leading-none font-mono select-none">
                                              VIP
                                            </span>
                                          )}
                                        </div>

                                        {/* Languages row with dot-meter */}
                                        <div className="space-y-0.5">
                                          <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-700 leading-none">
                                            <span>{isP ? 'EN PL' : 'CN'}</span>
                                            <span className="text-slate-400 font-normal">⇄</span>
                                            <span>{isP ? 'JP' : 'JP'}</span>
                                          </div>
                                          {/* Dots scale indicators */}
                                          <div className="flex items-center space-x-2 text-[7px] leading-none text-slate-300">
                                            <div className="flex space-x-0.5 text-emerald-500 font-black">• • • • •</div>
                                            <div className="text-slate-300 font-normal">⇄</div>
                                            <div className="flex space-x-0.5 text-indigo-500 font-black">• • • • •</div>
                                          </div>
                                        </div>

                                        {/* Gift Time */}
                                        <p className="text-[10px] text-slate-400 font-medium pt-0.5">{itemTime}</p>
                                      </div>
                                    </div>

                                    {/* Gift Icon & Coin Value Pill */}
                                    <div className="flex flex-col items-end space-y-1">
                                      {/* Gift Illustration */}
                                      <span className="text-2.5xl select-none hover:scale-110 transition-transform duration-200">{gift.giftIcon}</span>
                                      
                                      {/* HT Coin badge */}
                                      <div className="flex items-center space-x-1 bg-[#FAF7F2] border border-amber-200/50 rounded-full px-2 py-0.5 leading-none">
                                        <span className="w-3.5 h-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-[8px] font-black text-amber-950 rounded-full flex items-center justify-center font-mono">HT</span>
                                        <span className="font-mono text-[10px] font-black text-amber-800">{gift.coinValue}</span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })
                          )}
                        </div>

                        {/* Sticky Bottom Bar matching Screenshot 2 */}
                        <div className="border-t border-slate-100 px-4 py-3 bg-white flex items-center justify-between shrink-0 shadow-lg z-10">
                          <div className="flex items-center space-x-3">
                            <div className="relative shrink-0">
                              <img 
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" 
                                alt="Benguuuuuuuuuuuu" 
                                className="w-11 h-11 rounded-full object-cover border border-slate-200" 
                              />
                              <span className="absolute -bottom-1 -left-1 w-4 h-4 bg-white border border-slate-150 rounded-full flex items-center justify-center text-[10px] leading-none select-none shadow-xs">
                                🇨🇳
                              </span>
                            </div>
                            <div>
                              <div className="flex items-center space-x-1.5">
                                <span className="font-extrabold text-sm text-slate-900">Benguuuuuuuuuuuu</span>
                                <span className="bg-gradient-to-r from-[#212529] to-[#343a40] text-pink-300 text-[7px] font-extrabold px-1.5 py-0.5 rounded-full uppercase font-mono tracking-wider">VIP+</span>
                              </div>
                              <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                                {config.currentLanguage === 'zh' ? '赠送价值0HT币的礼物' : 'Send gift worth 0 HT Coins'}
                              </p>
                            </div>
                          </div>

                          <button 
                            id="btn-sticky-send-gift"
                            onClick={() => {
                              setShowGiftListOnDetail(false);
                              setGiftModalPostId(activePost.id);
                            }}
                            className="bg-[#7B2CBF] hover:bg-indigo-700 text-white font-extrabold text-sm px-6 py-2.5 rounded-full shadow transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
                          >
                            {config.currentLanguage === 'zh' ? '赠送' : 'Send'}
                          </button>
                        </div>

                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            )}
          </AnimatePresence>

          {/* MODAL: Send Gift High-Fidelity Bottom Sheet Overlay */}
          <AnimatePresence>
            {giftModalPostId && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 z-[60] flex items-end justify-center"
                onClick={() => setGiftModalPostId(null)}
              >
                <motion.div 
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className="bg-white rounded-t-[32px] w-full max-h-[92%] overflow-hidden shadow-2xl text-slate-800 flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Bottom Sheet Header */}
                  <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-slate-50">
                    <div className="flex items-center space-x-2">
                      <button 
                        type="button" 
                        onClick={() => setGiftModalPostId(null)}
                        className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        <X className="w-5 h-5 stroke-[2.5]" />
                      </button>
                      <span className="font-bold text-sm text-slate-800">
                        {config.currentLanguage === 'zh' ? (
                          <>赠送礼物给 <span className="text-[#7B2CBF]">{posts.find(p => p.id === giftModalPostId)?.user.name || 'Henry 恒立'}</span></>
                        ) : (
                          <>Send gift to <span className="text-[#7B2CBF]">{posts.find(p => p.id === giftModalPostId)?.user.name || 'Henry 恒立'}</span></>
                        )}
                      </span>
                    </div>

                    {/* Gold Balance Pill "HT 271 +" */}
                    <div className="flex items-center space-x-1 bg-[#FAF7F2] border border-amber-200/60 rounded-full px-2.5 py-1">
                      <span className="w-4 h-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[10px] font-black text-amber-950 rounded-full flex items-center justify-center font-mono">H</span>
                      <span className="font-mono text-xs font-black text-amber-800">271</span>
                      <span className="w-4 h-4 bg-[#7B2CBF] text-white text-[10px] font-extrabold rounded-full flex items-center justify-center font-mono cursor-pointer hover:bg-indigo-800 ml-1 leading-none">+</span>
                    </div>
                  </div>

                  {/* Gift panel tab bar */}
                  <div className="px-5 pt-3 shrink-0">
                    <div className="flex items-center space-x-6 border-b border-slate-100 pb-2.5 text-xs font-bold text-slate-400">
                      <button 
                        type="button"
                        onClick={() => setActiveGiftTab('gift')}
                        className={`relative pb-1 transition-colors ${activeGiftTab === 'gift' ? 'text-slate-900 font-extrabold' : 'hover:text-slate-600'}`}
                      >
                        {config.currentLanguage === 'zh' ? '礼物' : 'Gifts'}
                        {activeGiftTab === 'gift' && (
                          <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#7B2CBF] rounded-full" />
                        )}
                      </button>
                      <button 
                        type="button"
                        onClick={() => setActiveGiftTab('sent')}
                        className={`relative pb-1 transition-colors ${activeGiftTab === 'sent' ? 'text-slate-900 font-extrabold' : 'hover:text-slate-600'}`}
                      >
                        {config.currentLanguage === 'zh' ? '送过' : 'Sent'}
                        {activeGiftTab === 'sent' && (
                          <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#7B2CBF] rounded-full" />
                        )}
                      </button>
                      <button 
                        type="button"
                        onClick={() => setActiveGiftTab('bag')}
                        className={`relative pb-1 transition-colors ${activeGiftTab === 'bag' ? 'text-slate-900 font-extrabold' : 'hover:text-slate-600'}`}
                      >
                        {config.currentLanguage === 'zh' ? '背包' : 'Backpack'}
                        {activeGiftTab === 'bag' && (
                          <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#7B2CBF] rounded-full" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Gift Selection Content (4-column scrollable grid) */}
                  <div className="flex-1 overflow-y-auto px-5 py-4 min-h-[260px] max-h-[380px] scrollbar-thin">
                    {activeGiftTab === 'gift' ? (
                      <div className="grid grid-cols-4 gap-2.5">
                        {mockGiftsList.map((preset, idx) => {
                          const isSelected = selectedGiftIndex === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedGiftIndex(idx)}
                              className={`rounded-2xl p-2.5 border flex flex-col items-center justify-center relative transition-all duration-200 ${
                                isSelected 
                                  ? 'bg-[#F4EFFF] border-[#7B2CBF] text-slate-900 shadow-sm scale-[1.03]' 
                                  : 'bg-slate-50 border-transparent text-slate-700 hover:bg-slate-100/70'
                              }`}
                            >
                              {/* VIP badge */}
                              {preset.isVip && (
                                <span className="absolute top-0 left-0 bg-gradient-to-r from-[#7B2CBF] to-[#9D4EDD] text-white text-[7px] font-extrabold px-1.5 py-0.5 rounded-tl-xl rounded-br-lg leading-none uppercase tracking-wider">VIP</span>
                              )}
                              
                              {/* Gift emoji icon */}
                              <span className="text-2.5xl my-1 select-none">{preset.icon}</span>
                              
                              {/* Gift title */}
                              <p className="text-[10px] font-bold tracking-tight text-slate-800 text-center truncate w-full mt-1">
                                {preset.name}
                              </p>
                              
                              {/* Coin cost */}
                              <p className="text-[9px] text-slate-400 font-black font-mono text-center mt-0.5">
                                {preset.val}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    ) : activeGiftTab === 'sent' ? (
                      <div className="flex flex-col items-center justify-center py-10 text-slate-400 space-y-2">
                        <span className="text-3xl">🕊️</span>
                        <p className="text-xs text-center px-4">
                          {config.currentLanguage === 'zh' ? '暂无送礼足迹，快去挑选礼物赠送给对方吧~' : 'No sent history yet. Pick a gift and send it!'}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-10 text-slate-400 space-y-2">
                        <span className="text-3xl">🎒</span>
                        <p className="text-xs text-center px-4">
                          {config.currentLanguage === 'zh' ? '背包空空如也，参与活动可获得专属礼物哦~' : 'Your backpack is empty. Join events to collect exclusive gifts!'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Submit button bar */}
                  <div className="p-5 border-t border-slate-50 bg-white shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSendGiftSubmit()}
                      className="w-full bg-[#7B2CBF] text-white font-black text-sm py-3.5 rounded-full hover:bg-[#621B9E] active:scale-[0.98] transition-all duration-150 shadow-md flex items-center justify-center space-x-1.5"
                    >
                      <span>{config.currentLanguage === 'zh' ? '赠送' : 'Send'}</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
