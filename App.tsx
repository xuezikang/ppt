import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { SlideType } from './types';
import {
  IconCloud, IconBatteryFull, IconBatteryMed, IconBatteryLow,
  IconGoodStress, IconBadStress, IconMusic, IconRun, IconTalk, IconSleep,
  IconTrash, IconParty, IconGame, IconDice, IconShare, IconGift, IconHelp,
  IconTear, IconCandy
} from './components/Icons';

// --- Slide Content Components ---

// Slide 1: Cover
const CoverSlide = () => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-fade-in">
    <div className="relative">
        <div className="absolute -top-10 -left-20 opacity-20 animate-pulse"><IconCloud /></div>
        <div className="z-10"><IconCloud /></div>
        <div className="absolute -bottom-5 -right-20 opacity-30 animate-bounce"><IconCloud /></div>
    </div>
    <div className="space-y-4">
      <h1 className="text-5xl md:text-7xl font-black text-morandi-text tracking-wide">
        拒绝内耗，<br/>给心情放个假
      </h1>
      <div className="w-24 h-1 bg-morandi-sage mx-auto rounded-full"></div>
      <h2 className="text-2xl md:text-3xl text-morandi-text opacity-80 font-light">
        —— 心理减压主题班会
      </h2>
    </div>
  </div>
);

// Slide 2: Warm Up
const WarmUpSlide = () => (
  <div className="flex flex-col md:flex-row items-center justify-between h-full px-10 md:px-24 gap-12">
    <div className="flex-1 space-y-6 text-left">
      <h2 className="text-4xl font-bold text-morandi-text">此刻的你，<br/>电量剩多少？</h2>
      <p className="text-xl text-gray-600 leading-relaxed">
        闭上眼，深呼吸。<br/>
        诚实地感受一下现在的身体状态...
      </p>
      <div className="p-6 bg-white/50 rounded-xl border-l-4 border-morandi-sage">
        <p className="text-lg text-morandi-text">请伸出你的手指比划一下：</p>
      </div>
    </div>
    
    <div className="flex-1 flex flex-col gap-6">
      <div className="glass-card p-6 rounded-2xl flex items-center gap-4 transform hover:scale-105 transition-transform duration-300 cursor-pointer">
        <IconBatteryFull />
        <div>
            <h3 className="text-xl font-bold text-green-700">1-3分</h3>
            <p className="text-sm text-gray-500">电量满格，心情美滋滋</p>
        </div>
      </div>
      <div className="glass-card p-6 rounded-2xl flex items-center gap-4 transform hover:scale-105 transition-transform duration-300 cursor-pointer">
        <IconBatteryMed />
        <div>
            <h3 className="text-xl font-bold text-yellow-600">4-7分</h3>
            <p className="text-sm text-gray-500">有点累，需要充充电</p>
        </div>
      </div>
      <div className="glass-card p-6 rounded-2xl flex items-center gap-4 transform hover:scale-105 transition-transform duration-300 cursor-pointer">
        <IconBatteryLow />
        <div>
            <h3 className="text-xl font-bold text-red-600">8-10分</h3>
            <p className="text-sm text-gray-500">警报拉响，急需救援！</p>
        </div>
      </div>
    </div>
  </div>
);

// Slide 3: Science (Stress)
const ScienceStressSlide = () => (
  <div className="h-full flex flex-col px-8 md:px-16 py-12">
    <h2 className="text-4xl font-bold text-center mb-12 text-morandi-text">压力，其实是我们的“保镖”</h2>
    
    <div className="flex-1 flex flex-col md:flex-row gap-8 items-stretch">
        {/* Good Stress */}
        <div className="flex-1 bg-morandi-yellow/30 rounded-3xl p-8 flex flex-col items-center text-center border-2 border-morandi-yellow">
            <div className="mb-6 p-6 bg-white rounded-full shadow-sm"><IconGoodStress /></div>
            <h3 className="text-2xl font-bold text-morandi-text mb-4">🌟 适度压力</h3>
            <ul className="text-left space-y-3 text-gray-700">
                <li>✅ 让我们集中注意力</li>
                <li>✅ 激发潜能通过考试</li>
                <li>✅ 更有动力完成挑战</li>
            </ul>
        </div>

        {/* Bad Stress */}
        <div className="flex-1 bg-gray-100 rounded-3xl p-8 flex flex-col items-center text-center border-2 border-gray-200">
            <div className="mb-6 p-6 bg-white rounded-full shadow-sm"><IconBadStress /></div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">💣 过度压力</h3>
            <ul className="text-left space-y-3 text-gray-600">
                <li>❌ 持续失眠、焦虑</li>
                <li>❌ 疯狂掉头发</li>
                <li>❌ 甚至不想说话</li>
            </ul>
        </div>
    </div>

    <div className="mt-10 text-center">
        <span className="inline-block px-8 py-3 bg-morandi-sage text-white text-xl rounded-full font-medium shadow-lg">
            “压力不是敌人，它只是需要被管理的能量。”
        </span>
    </div>
  </div>
);

// Slide 4: Tips
const TipsSlide = () => (
  <div className="h-full flex flex-col px-6 md:px-16 py-10">
    <h2 className="text-4xl font-bold text-center mb-10 text-morandi-text">我的“回血”指南</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 max-w-5xl mx-auto w-full">
        <div className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow border-l-8 border-morandi-sage">
            <div className="p-4 bg-morandi-sageLight rounded-full"><IconMusic /></div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">听歌 / 冥想</h3>
                <p className="text-gray-500">给大脑做个深层 SPA</p>
            </div>
        </div>
        <div className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow border-l-8 border-morandi-yellow">
            <div className="p-4 bg-morandi-yellow rounded-full"><IconRun /></div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">运动 / 散步</h3>
                <p className="text-gray-500">促进多巴胺分泌，快乐起来</p>
            </div>
        </div>
        <div className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow border-l-8 border-pink-300">
            <div className="p-4 bg-pink-100 rounded-full"><IconTalk /></div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">吐槽 / 倾诉</h3>
                <p className="text-gray-500">不要一个人扛，说出来</p>
            </div>
        </div>
        <div className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow border-l-8 border-indigo-300">
            <div className="p-4 bg-indigo-100 rounded-full"><IconSleep /></div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">睡个好觉</h3>
                <p className="text-gray-500">重启系统，明天又是新的一天</p>
            </div>
        </div>
    </div>
  </div>
);

// Slide 5: Interaction (Trash)
const InteractionSlide = () => (
  <div className="h-full flex flex-col items-center justify-center text-center px-8 bg-gray-100 relative overflow-hidden">
    {/* Background Decoration */}
    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200"></div>
    
    <div className="z-10 bg-white p-10 rounded-3xl shadow-xl max-w-2xl w-full">
        <div className="mb-6 flex justify-center animate-bounce-slow">
            <IconTrash />
        </div>
        <h2 className="text-4xl font-bold text-gray-700 mb-2">情绪回收站 🗑️</h2>
        <p className="text-gray-400 text-sm mb-8">在这里，你是安全的。</p>
        
        <div className="text-left space-y-4 bg-gray-50 p-6 rounded-xl border border-gray-200">
            <p className="text-lg text-gray-700">📝 <strong>请在纸条上写下你最近最大的压力或烦恼。</strong></p>
            <p className="text-md text-gray-500 pl-8">（不想被念出来的，请在角落画个 ❌）</p>
            <p className="text-lg text-gray-700">✨ 写完后，请把它折好，投入我们的“回收箱”。</p>
        </div>
    </div>
  </div>
);

// Slide 6: Game Intro
const GameIntroSlide = () => (
  <div className="h-full flex flex-col items-center justify-center text-center bg-morandi-yellow relative overflow-hidden">
    <div className="absolute top-10 left-10 animate-spin-slow"><IconGame /></div>
    <div className="absolute bottom-10 right-10 animate-bounce"><IconDice /></div>
    
    <div className="z-10">
        <div className="flex justify-center mb-6"><IconParty /></div>
        <h1 className="text-5xl md:text-6xl font-black text-orange-800 mb-8 drop-shadow-sm">
            解忧杂货铺<br/>
            <span className="text-4xl">· 开张啦！ ·</span>
        </h1>
        
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg max-w-3xl mx-auto">
            <div className="mb-6">
                <h3 className="text-2xl font-bold text-orange-700 mb-2">🎮 游戏规则</h3>
                <p className="text-xl text-orange-900">击鼓传花 / 数字炸弹</p>
            </div>
            <div className="border-t-2 border-orange-200 pt-6">
                <h3 className="text-2xl font-bold text-red-600 mb-2">🔥 天选之子任务</h3>
                <p className="text-xl text-orange-900">
                    抽取一张“压力纸条”<br/>并完成挑战！
                </p>
            </div>
        </div>
    </div>
  </div>
);

// Slide 7: Game Choices (Crucial) - Increased Font Sizes
const GameChoiceSlide = () => (
  <div className="h-full flex flex-col px-6 py-8 bg-gradient-to-b from-morandi-cream to-white">
    <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-morandi-text">
        如果你是“天选之子”，请三选一：
    </h2>
    
    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch max-w-7xl mx-auto w-full">
        {/* Choice 1 */}
        <div className="group bg-white border-2 border-blue-100 rounded-3xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-xl hover:border-blue-300 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <IconShare />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">1️⃣ 分享看法</h3>
            <p className="text-gray-600 text-xl leading-relaxed flex-1 flex items-center">
                “如果是我的话，我会……”
            </p>
            <div className="w-full mt-4 py-3 bg-blue-50 text-blue-500 font-bold text-sm rounded-lg uppercase tracking-wider">观点输出</div>
        </div>

        {/* Choice 2 */}
        <div className="group bg-white border-2 border-pink-100 rounded-3xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-xl hover:border-pink-300 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-pink-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <IconGift />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6">2️⃣ 送出祝福</h3>
            <p className="text-gray-600 text-xl leading-relaxed flex-1 flex items-center">
                “我想给这位同学一个抱抱，告诉他/她……”
            </p>
            <div className="w-full mt-4 py-3 bg-pink-50 text-pink-500 font-bold text-sm rounded-lg uppercase tracking-wider">情感支持</div>
        </div>

        {/* Choice 3 */}
        <div className="group bg-white border-2 border-orange-100 rounded-3xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-xl hover:border-orange-300 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-orange-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <IconHelp />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-orange-600 mb-6">3️⃣ 场外求助</h3>
            <p className="text-gray-600 text-xl leading-relaxed flex-1 flex items-center">
                “这题超纲了！全班大神谁有经验能帮帮他？”
            </p>
            <div className="w-full mt-4 py-3 bg-orange-50 text-orange-500 font-bold text-sm rounded-lg uppercase tracking-wider">集体智慧</div>
        </div>
    </div>
  </div>
);

// Slide 8: Ritual
const RitualSlide = () => (
  <div className="relative h-full flex flex-col items-center justify-center text-center overflow-hidden">
    {/* Background Image */}
    <div 
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=2070&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.5)'
      }}
    ></div>
    
    <div className="relative z-10 text-white px-6 animate-fade-in">
        <div className="mb-8 animate-pulse"><IconTear /></div>
        <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-wider text-shadow-lg">撕碎压力，带走快乐</h2>
        <div className="space-y-8 text-xl md:text-3xl font-light opacity-95">
            <p>现在，请拿出你的那张纸条。</p>
            <p className="text-5xl md:text-6xl font-black my-10 text-yellow-200">3，2，1…… 撕碎它！ 👋</p>
            <div className="flex items-center justify-center gap-4 bg-white/20 backdrop-blur-md px-8 py-4 rounded-full inline-flex mt-4 hover:bg-white/30 transition">
                <IconCandy />
                <span className="font-medium">生活虽苦，但我们有糖。</span>
            </div>
        </div>
    </div>
  </div>
);

// Slide 9: Ending
const EndingSlide = () => (
  <div className="h-full flex flex-col items-center justify-center text-center bg-morandi-cream">
    <div className="max-w-3xl px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-morandi-text mb-12 leading-tight">
            愿你关关难过关关过<br/>
            <span className="text-morandi-sage">前路漫漫亦灿灿</span>
        </h2>
        <div className="w-32 h-1 bg-gray-300 mx-auto mb-12"></div>
        <p className="text-xl text-gray-500 font-light">
            谢谢大家！
        </p>
    </div>
  </div>
);

// --- Main App Component ---

const SLIDES = [
  { type: SlideType.COVER, component: <CoverSlide />, bg: 'bg-morandi-cream' },
  { type: SlideType.CHECK_IN, component: <WarmUpSlide />, bg: 'bg-morandi-cream' },
  { type: SlideType.SCIENCE_STRESS, component: <ScienceStressSlide />, bg: 'bg-white' },
  { type: SlideType.SCIENCE_TIPS, component: <TipsSlide />, bg: 'bg-morandi-creamDark' },
  { type: SlideType.INTERACTION, component: <InteractionSlide />, bg: 'bg-gray-100' },
  { type: SlideType.GAME_INTRO, component: <GameIntroSlide />, bg: 'bg-morandi-yellow' },
  { type: SlideType.GAME_CHOICE, component: <GameChoiceSlide />, bg: 'bg-morandi-cream' },
  { type: SlideType.RITUAL, component: <RitualSlide />, bg: 'bg-gray-900' }, // Dark bg for ritual
  { type: SlideType.ENDING, component: <EndingSlide />, bg: 'bg-morandi-cream' },
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Peaceful piano music placeholder URL (Copyright free source or placeholder)
  // In a real scenario, replace this with your local file path or specific URL
  const BGM_URL = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=music-for-video-relaxing-background-116741.mp3"; 

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, SLIDES.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Auto-play suggestion or logic for Ritual slide (Slide 7 index 7)
  useEffect(() => {
    if (currentSlide === 7 && !musicPlaying) {
       // We can't auto-play reliably without interaction, but we can show a toast or just let user click
    }
  }, [currentSlide, musicPlaying]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false));
      }
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
        if (musicPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log("Playback prevented:", e));
        }
        setMusicPlaying(!musicPlaying);
    }
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden font-sans text-gray-800 selection:bg-morandi-sage selection:text-white">
      
      {/* Audio Element */}
      <audio ref={audioRef} src={BGM_URL} loop />

      {/* Main Slide Area */}
      <div className={`w-full h-full transition-colors duration-700 ${SLIDES[currentSlide].bg}`}>
         {/* Content with transition key */}
         <div key={currentSlide} className="w-full h-full animate-slide-in">
            {SLIDES[currentSlide].component}
         </div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-center pointer-events-none z-50">
        <div className="text-gray-400 text-sm pointer-events-auto bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
           {currentSlide + 1} / {SLIDES.length}
        </div>

        <div className="flex gap-4 pointer-events-auto">
           {/* Music Toggle */}
           <button 
             onClick={toggleMusic}
             className={`p-3 rounded-full shadow-lg hover:scale-110 transition-all ${musicPlaying ? 'bg-green-100 text-green-600' : 'bg-white/80 text-gray-400'}`}
             title="背景音乐"
           >
             {musicPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
           </button>

           <button 
             onClick={prevSlide}
             disabled={currentSlide === 0}
             className="p-3 rounded-full bg-white/80 shadow-lg hover:bg-white disabled:opacity-30 hover:scale-110 transition-all text-morandi-text"
           >
             <ChevronLeft size={24} />
           </button>
           <button 
             onClick={nextSlide}
             disabled={currentSlide === SLIDES.length - 1}
             className="p-3 rounded-full bg-morandi-sage shadow-lg hover:bg-morandi-sageLight disabled:opacity-30 hover:scale-110 transition-all text-white"
           >
             <ChevronRight size={24} />
           </button>
           <button 
             onClick={toggleFullscreen}
             className="p-3 rounded-full bg-white/80 shadow-lg hover:bg-white hover:scale-110 transition-all text-gray-600 hidden md:block"
           >
             <Maximize2 size={24} />
           </button>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-200/30 z-50">
        <div 
            className="h-full bg-morandi-sage transition-all duration-500 ease-out"
            style={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
        ></div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in {
            animation: fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-bounce-slow {
            animation: bounce 3s infinite;
        }
        .animate-spin-slow {
            animation: spin 10s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .text-shadow-lg {
            text-shadow: 0 4px 8px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
}

export default App;