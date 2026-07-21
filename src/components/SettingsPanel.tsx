import React from 'react';
import { 
  Sliders, ToggleLeft, ToggleRight, Sparkles, HelpCircle, 
  Settings, CheckCircle2, XCircle, Trash2, Globe, AlertTriangle
} from 'lucide-react';
import { Post, GlobalConfig, Gift } from '../types';
import { mockGiftsList } from '../data';

interface SettingsPanelProps {
  config: GlobalConfig;
  onChangeConfig: (newConfig: GlobalConfig) => void;
  posts: Post[];
  onSetGiftValidity: (postId: string, giftId: string, isValid: boolean) => void;
  onClearGifts: (postId: string) => void;
  onResetPosts: () => void;
  currentTab: string;
}

export default function SettingsPanel({
  config,
  onChangeConfig,
  posts,
  onSetGiftValidity,
  onClearGifts,
  onResetPosts,
  currentTab
}: SettingsPanelProps) {
  
  const handleMasterToggle = () => {
    onChangeConfig({
      ...config,
      masterSwitch: !config.masterSwitch
    });
  };

  const handleTabToggle = (tabId: string) => {
    onChangeConfig({
      ...config,
      tabConfigs: {
        ...config.tabConfigs,
        [tabId]: !config.tabConfigs[tabId]
      }
    });
  };

  const handleLanguageToggle = () => {
    onChangeConfig({
      ...config,
      currentLanguage: config.currentLanguage === 'zh' ? 'en' : 'zh'
    });
  };

  // Helper to get top gift for a post
  const getTopGift = (post: Post): Gift | null => {
    const validGifts = post.gifts.filter(g => g.isValid);
    if (validGifts.length === 0) return null;
    return [...validGifts].sort((a, b) => {
      if (b.coinValue !== a.coinValue) {
        return b.coinValue - a.coinValue;
      }
      return b.timestamp - a.timestamp;
    })[0];
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 flex flex-col h-full space-y-6">
      
      {/* Panel Title */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center space-x-2 text-indigo-600">
          <Sliders className="w-5 h-5" />
          <h2 className="font-extrabold text-base tracking-tight text-slate-900">
            {config.currentLanguage === 'zh' ? '功能管理与调试控制台' : 'Feature Control Panel'}
          </h2>
        </div>
        
        {/* Language selector */}
        <button 
          onClick={handleLanguageToggle}
          className="flex items-center space-x-1 bg-slate-50 border border-slate-200 hover:bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600 transition-colors"
        >
          <Globe className="w-3.5 h-3.5 text-slate-400" />
          <span>{config.currentLanguage === 'zh' ? 'English' : '简体中文'}</span>
        </button>
      </div>

      {/* Main Settings Group */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {config.currentLanguage === 'zh' ? '① 条件开关控制' : '① Global & Tab Switches'}
        </h3>
        
        {/* Master Switch Row */}
        <div className="flex items-center justify-between bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/30">
          <div className="space-y-0.5">
            <span className="font-bold text-sm text-slate-800">
              {config.currentLanguage === 'zh' ? '总开关 (Master Switch)' : 'Master Switch'}
            </span>
            <p className="text-[11px] text-slate-500">
              {config.currentLanguage === 'zh' ? '开启后，礼物痕迹功能方可生效' : 'Enable/Disable the entire gift trace display'}
            </p>
          </div>
          <button 
            onClick={handleMasterToggle}
            className="transition-transform active:scale-90"
          >
            {config.masterSwitch ? (
              <ToggleRight className="w-12 h-12 text-[#3F37C9] stroke-[1.5]" />
            ) : (
              <ToggleLeft className="w-12 h-12 text-slate-300 stroke-[1.5]" />
            )}
          </button>
        </div>

        {/* Tab Switch Controls */}
        <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-bold text-xs text-slate-700">
              {config.currentLanguage === 'zh' ? '信息流 Tab 局部开关' : 'Feed Tab Switches'}
            </span>
            <span className="text-[9px] text-slate-400 font-semibold uppercase">
              {config.currentLanguage === 'zh' ? '支持独立开启/关闭' : 'Independent toggle'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'latest', cn: '最新', en: 'Latest' },
              { id: 'recommend', cn: '推荐', en: 'Recommend' },
              { id: 'help', cn: '互助', en: 'Help' },
              { id: 'selfie', cn: '自拍', en: 'Selfie' },
              { id: 'nearby', cn: '附近', en: 'Nearby' }
            ].map(tab => {
              const isEnabled = config.tabConfigs[tab.id] ?? false;
              const isCurrent = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabToggle(tab.id)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                    isEnabled 
                      ? 'bg-emerald-50/50 border-emerald-100 text-emerald-900' 
                      : 'bg-rose-50/30 border-rose-100/50 text-slate-500'
                  } ${isCurrent ? 'ring-2 ring-[#3F37C9]' : ''}`}
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-xs">
                      {config.currentLanguage === 'zh' ? tab.cn : tab.en}
                    </span>
                    {isCurrent && (
                      <span className="block text-[8px] font-bold text-[#3F37C9] uppercase">
                        {config.currentLanguage === 'zh' ? '当前浏览中' : 'Viewing'}
                      </span>
                    )}
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ${isEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-rose-400'}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Post-Level Data Inspector & Fallback Testing */}
      <div className="flex-1 flex flex-col space-y-3 overflow-hidden">
        <div className="flex items-center justify-between shrink-0">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {config.currentLanguage === 'zh' ? '② 数据状态与级联计算器' : '② Supporter Real-time Analyzer'}
          </h3>
          <button 
            onClick={onResetPosts}
            className="text-[10px] text-indigo-600 font-bold hover:underline"
          >
            {config.currentLanguage === 'zh' ? '重置原始数据' : 'Reset Data'}
          </button>
        </div>

        {/* Posts Interactive List */}
        <div className="flex-1 overflow-y-auto border border-slate-100 rounded-2xl p-3 space-y-3.5 bg-slate-50/30 scrollbar-thin">
          {posts.map(post => {
            const topGift = getTopGift(post);
            
            // Checks
            const isTabEnabled = config.tabConfigs[currentTab] ?? false;
            const hasGifts = post.gifts.length > 0;
            const meetsThreshold = topGift ? topGift.coinValue >= config.globalThreshold : false;
            const willDisplay = config.masterSwitch && isTabEnabled && meetsThreshold;

            return (
              <div key={post.id} className="bg-white rounded-xl p-3 border border-slate-100 shadow-2xs space-y-2 text-xs">
                
                {/* Header info */}
                <div className="flex items-center justify-between border-b border-slate-50 pb-1.5">
                  <div className="flex items-center space-x-2">
                    <img src={post.user.avatar} className="w-5 h-5 rounded-full object-cover" />
                    <span className="font-bold text-slate-800">{post.user.name}的动态</span>
                  </div>
                  
                  {/* Status Indicator */}
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    willDisplay 
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    {willDisplay 
                      ? (config.currentLanguage === 'zh' ? '● 外显中' : '● Visible') 
                      : (config.currentLanguage === 'zh' ? '○ 隐藏' : '○ Hidden')}
                  </span>
                </div>

                {/* Checks Details Checklist */}
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] text-slate-500 py-1 font-sans">
                  <div className="flex items-center space-x-1">
                    {config.masterSwitch ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-400" />
                    )}
                    <span>{config.currentLanguage === 'zh' ? '总开关开启' : 'Master Switch'}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {isTabEnabled ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-400" />
                    )}
                    <span>{config.currentLanguage === 'zh' ? `Tab [${currentTab}] 开启` : `Tab [${currentTab}] Switch`}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {topGift ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-400" />
                    )}
                    <span>{config.currentLanguage === 'zh' ? '有送礼记录' : 'Has Gift Rec'}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {meetsThreshold ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-400" />
                    )}
                    <span>
                      {config.currentLanguage === 'zh' 
                        ? `最高价值 (=${topGift ? topGift.coinValue : 0}) ≥ 50` 
                        : `Top Val (=${topGift ? topGift.coinValue : 0}) ≥ 50`}
                    </span>
                  </div>
                </div>

                {/* Gifts Detail and Deletion/Validity Modifier */}
                {post.gifts.length > 0 ? (
                  <div className="bg-slate-50 p-2 rounded-lg space-y-1.5 border border-slate-100">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                      <span>
                        {config.currentLanguage === 'zh' 
                          ? `全部礼物 (${post.gifts.length}笔 · 单次最高优先)` 
                          : `Gifts Rank (${post.gifts.length} total)`}
                      </span>
                      <button 
                        onClick={() => onClearGifts(post.id)}
                        className="text-rose-500 hover:text-rose-700 font-bold"
                        title="Clear all gifts"
                      >
                        {config.currentLanguage === 'zh' ? '清空' : 'Clear'}
                      </button>
                    </div>

                    <div className="space-y-1 max-h-[100px] overflow-y-auto scrollbar-thin">
                      {[...post.gifts]
                        .sort((a, b) => b.coinValue - a.coinValue)
                        .map((gift, gIdx) => {
                          const isCurrentTop = topGift?.id === gift.id;
                          return (
                            <div 
                              key={gift.id} 
                              className={`flex items-center justify-between p-1.5 rounded-md text-[10px] ${
                                isCurrentTop 
                                  ? 'bg-amber-100/50 border border-amber-200 text-amber-950 font-medium' 
                                  : 'bg-white border border-slate-100 text-slate-600'
                              } ${!gift.isValid ? 'opacity-50' : ''}`}
                            >
                              <div className="flex items-center space-x-1.5 truncate mr-2">
                                <span className="text-xs shrink-0">{gift.giftIcon}</span>
                                <span className="truncate">{gift.user.name}: {gift.giftName}</span>
                                <span className="font-mono bg-white/80 px-1 rounded text-slate-500 font-bold">
                                  {gift.coinValue}
                                </span>
                              </div>
                              
                              {/* Toggle Validity for testing: Requirement: 
                                  "最高价值记录失效后，重新计算并展示下一条满足门槛的有效记录；没有满足门槛的记录时不展示。" 
                              */}
                              <button
                                onClick={() => onSetGiftValidity(post.id, gift.id, !gift.isValid)}
                                className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                                  gift.isValid 
                                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                                }`}
                                title={gift.isValid ? "Click to invalidate (Refunded/Stale)" : "Click to validate"}
                              >
                                {gift.isValid 
                                  ? (config.currentLanguage === 'zh' ? '有效' : 'Valid') 
                                  : (config.currentLanguage === 'zh' ? '失效' : 'Invalid')}
                              </button>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ) : (
                  <div className="text-[10px] text-slate-400 italic text-center py-2 bg-slate-50/50 rounded-lg">
                    {config.currentLanguage === 'zh' ? '无送礼记录，可使用手机屏内的“送礼物”进行模拟' : 'No gifts yet. Send gifts to test.'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
