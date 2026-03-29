import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Github, Twitter, Mail, PenTool, Code2, Blocks, Sparkles, Box, Bot, Type, Layers, Flame, TrendingUp, Users, X, Search } from 'lucide-react';

// --- Data ---
const PROJECTS = [
  {
    id: 'genesis',
    navTitle: 'AIGC Creation',
    navTitleZh: 'AIGC创作',
    title: 'AIGC Creation',
    titleZh: 'AIGC创作',
    subtitle: 'Digital Artisan & Creative Coder',
    subtitleZh: '数字工匠 & 创意编程',
    cover: 'https://picsum.photos/seed/about-cover/1920/1080',
    role: 'Creator',
    year: '2026',
    tech: ['Design', 'Code', 'AI'],
    description: '一个在碳基生物和硅基逻辑之间反复横跳的数字工匠。我致力于将复杂的技术转化为直观、优美的交互体验。',
    videos: [
      { title: 'Genesis Launch Trailer', url: 'https://www.w3schools.com/html/mov_bbb.mp4', platform: 'YouTube', views: '120万 播放' },
      { title: 'Character Showcase: Aria', url: 'https://www.w3schools.com/html/mov_bbb.mp4', platform: 'Bilibili', views: '85万 播放' },
      { title: 'Behind the Scenes', url: 'https://www.w3schools.com/html/mov_bbb.mp4', platform: 'Twitter', views: '42万 播放' },
      { title: 'Neural Decryption Demo', url: 'https://www.w3schools.com/html/mov_bbb.mp4', platform: 'TikTok', views: '210万 播放' },
      { title: 'System Core Initialization', url: 'https://www.w3schools.com/html/mov_bbb.mp4', platform: 'YouTube', views: '90万 播放' }
    ],
    characters: [
      { name: '江烬', role: '深情霸总', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop', heatValue: 82000, heatDisplay: '8.2w', desc: '冷峻外表下藏着极致的深情。', intro: '作为跨国集团的掌舵人，江烬习惯了掌控一切。但在冷峻不近人情的外表下，隐藏着对唯一光芒的偏执与深情。他不仅是财富与权力的象征，更是危险与诱惑的结合体。', platforms: [{ name: '热度值', heat: '8.2w' }] },
      { name: '谢燃', role: '桀骜少年', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop', heatValue: 90000, heatDisplay: '9.0w', desc: '如烈火般炽热，永不服输。', intro: '天才电竞选手，赛场上的烈火。桀骜不驯，拒绝一切规则与束缚。但在他张扬的青春背后，是一颗永远为你跳动的赤诚之心。', platforms: [{ name: '热度值', heat: '9.0w' }] },
      { name: '陆砚深', role: '温润如玉', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop', heatValue: 92000, heatDisplay: '9.2w', desc: '谦谦君子，温润如玉。', intro: '温文尔雅的大学教授，学术界的泰斗。他总是带着温和的笑容，用最理性的声音说出最动人的情话。他的世界原本只有黑白，直到你的出现。', platforms: [{ name: '热度值', heat: '9.2w' }] },
      { name: '沈知珩', role: '高冷教授', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=800&auto=format&fit=crop', heatValue: 93000, heatDisplay: '9.3w', desc: '禁欲系的天才，理性至上。', intro: '顶尖外科医生，被誉为“上帝之手”。极度理智、冷静，甚至有些不近人情。他习惯用解剖学的视角看待世界，却无法解析自己对你逐渐失控的心跳。', platforms: [{ name: '热度值', heat: '9.3w' }] }
    ]
  },
  {
    id: 'StarDeam',
    navTitle: 'StarDeam',
    navTitleZh: '星梦之路',
    title: 'StarDeam',
    titleZh: '星梦之路',
    subtitle: 'AI Entertainment Interactive Game',
    subtitleZh: 'AI娱乐圈互动文游',
    cover: 'https://images.unsplash.com/photo-1496337589254-7e19d01ced44?q=80&w=1920&auto=format&fit=crop',
    role: '产品负责人',
    year: '2024',
    tech: ['大模型提示词工程', '产品策略', '游戏化设计'],
    description: '一款探索娱乐行业黑暗与华丽面的互动文字游戏。玩家通过训练、公共关系和人际关系导航，打造属于自己的成名之路。',
    synopsisImage: 'https://images.unsplash.com/photo-1496337589254-7e19d01ced44?q=80&w=1920&auto=format&fit=crop',
    link: 'https://stardeam.netlify.app/?ref=watcha.cn',
    linkText: '体验 StarDeam',
    characters: [
      { name: '顾星泽', role: '顶流偶像', image: '/jz.webp', heatValue: 95000, heatDisplay: '9.5w', desc: '站在聚光灯下的完美偶像，内心却渴望真实的触碰。', intro: '国民级顶流偶像，拥有完美的容颜和无可挑剔的舞台表现力。在聚光灯下他是万众瞩目的神明，但在无人的角落，他只渴望一个能触碰他真实灵魂的人。', platforms: [{ name: '粉丝数', heat: '2500w' }] },
      { name: '秦楚', role: '金牌经纪人', image: '/lys.webp', heatValue: 88000, heatDisplay: '8.8w', desc: '手段雷厉风行，只看重利益与结果的操盘手。', intro: '娱乐圈令人闻风丧胆的金牌经纪人。手段雷厉风行，深谙名利场的生存法则。在他眼中，一切都可以被交易和计算，直到他发现有些东西是无价的。', platforms: [{ name: '掌控力', heat: 'Max' }] },
      { name: '苏夏', role: '天才导演', image: '/szy.webp', heatValue: 82000, heatDisplay: '8.2w', desc: '偏执的艺术疯子，只为寻找完美的缪斯。', intro: '才华横溢却性格偏执的青年导演。他的镜头下诞生过无数经典，但他始终在寻找那个能完美诠释他心中极致美学的“缪斯”。为了艺术，他可以陷入疯狂。', platforms: [{ name: '获奖数', heat: '12' }] }
    ],
    features: [
      {
        title: '梦境起点 (登录与建档)',
        image: '/S1.webp',
        tech: '基于 React 19 的受控表单系统，实现玩家画像 (User Profile) 的初始化与动态人设裁切。采用轻量化资源分包策略，优先加载 characters/login 资源以优化首屏 FCP 性能。',
        gameplay: '开启专属演艺生涯，通过高自由度的建档系统定义你的初始属性与视觉形象，为后续的长线剧情埋下数值伏笔。'
      },
      {
        title: '名利场地图 (场景切换)',
        image: '/xr.webp',
        tech: '采用非路由式的局部 UI 状态调度逻辑，通过 currentLocation 状态实时驱动主内容区的组件渲染。利用 Vite 6 的按需加载特性，将不同地点的业务逻辑解耦，降低主包体积。',
        gameplay: '在繁华都市中周旋，自由往返于经纪公司、拍摄现场与私人空间。每一个地点都承载着独特的通告机会与随机突发事件。'
      },
      {
        title: '星途博弈 (行动与通告)',
        image: '/S1_small.webp',
        tech: '核心游戏循环 (Game Loop) 运行于 gameState 响应式对象之上，精准计算各项行动对属性、时间与行业波动的影响。通过 Zustand 实现跨组件的成就解锁与好感度状态同步。',
        gameplay: '深度的数值经营策略。你需要精准分配体力与精力，在演技训练、商务通告与社交拉扯中寻找最优解，冲击行业顶流。'
      },
      {
        title: '灵感碰撞 (AI 互动弹窗)',
        image: '/S1.webp',
        tech: '集成 Google Gemini 与 OpenAI-compatible 双引擎服务层，实现非预设性的动态剧情反馈。利用 Motion 库构建沉浸式弹窗动画，增强交互的视觉深度与反馈阻尼感。',
        gameplay: '打破传统文游的死板选项。AI 角色将根据你的过往决策与沟通风格，给出极具“活人感”的即时回应，让每一段人际羁绊都独一无二。'
      }
    ],
    images: []
  },
  {
    id: 'bloom',
    navTitle: 'Bloom',
    navTitleZh: '绽放',
    title: 'Bloom Phone',
    titleZh: '绽放终端',
    subtitle: 'Digital Companion Terminal',
    subtitleZh: '数字伴侣终端',
    cover: 'https://picsum.photos/seed/bloom-cover/1920/1080',
    role: '产品负责人',
    year: '2026',
    tech: ['AI Agent 设计', '用户体验 (UX)', '市场进入策略'],
    description: '一个拟物化界面，旨在弥合 AI 与人类交互之间的鸿沟。通过模仿熟悉的移动操作系统，它降低了复杂 AI 交互的门槛，具有实时聊天、动态馈送和状态连续性等功能。',
    link: '#',
    linkText: '启动 Bloom 终端',
    isMobileMockup: true,
    features: [
      {
        title: '数字视口 (iOS 仿真桌面)',
        image: 'https://picsum.photos/seed/bloom-feat1/800/1600',
        gallery: [
          'https://picsum.photos/seed/bloom-feat1-1/800/1600',
          'https://picsum.photos/seed/bloom-feat1-2/800/1600',
          'https://picsum.photos/seed/bloom-feat1-3/800/1600'
        ],
        tech: '基于 CSS Grid 与容器尺寸感知逻辑，实现 iOS 风格的四列网格布局，并支持 sizeTier 响应式档位驱动。Dock 栏采用固定底部锚点占位，确保在不同高宽比设备下的视觉重心稳定。',
        gameplay: '极致拟物化的手机系统体验。你可以自由排列桌面图标、放置功能小组件，在数字世界中复刻一个完全属于你的秘密视口。'
      },
      {
        title: '全域社交 (聊天与动态)',
        image: 'https://picsum.photos/seed/bloom-feat2/800/1600',
        gallery: [
          'https://picsum.photos/seed/bloom-feat2-1/800/1600',
          'https://picsum.photos/seed/bloom-feat2-2/800/1600',
          'https://picsum.photos/seed/bloom-feat2-3/800/1600'
        ],
        tech: '构建 Moments Orchestrator 调度系统，负责角色动态发布、触发编排及 AI 评论回复的自动化生成。采用 min-h-0 结合 overflow-y-auto 的约束布局，优化移动端长列表的滚动性能。',
        gameplay: '窥见 AI 角色的私生活。通过朋友圈点赞与评论互动，感受跨越次元的社交温度，角色甚至会根据你的动态给出意想不到的回应。'
      },
      {
        title: '沉浸叙事 (约会场景)',
        image: 'https://picsum.photos/seed/bloom-feat3/800/1600',
        gallery: [
          'https://picsum.photos/seed/bloom-feat3-1/800/1600',
          'https://picsum.photos/seed/bloom-feat3-2/800/1600',
          'https://picsum.photos/seed/bloom-feat3-3/800/1600'
        ],
        tech: '独立封装 runtimeClient AI 请求层，支持环境氛围、背景音乐与叙事文本的结构化输出 (JSON Mode)。通过背景图优先级链路，实现从本地上传到 URL 远程调用的平滑回退。',
        gameplay: '逃离现实，进入精心策划的约会时光。环境氛围随剧情波动而变化，配合专属 BGM 播放列表，打造电影级别的互动叙事体验。'
      },
      {
        title: '私域空间 (控制与自定义)',
        image: 'https://picsum.photos/seed/bloom-feat4/800/1600',
        gallery: [
          'https://picsum.photos/seed/bloom-feat4-1/800/1600',
          'https://picsum.photos/seed/bloom-feat4-2/800/1600',
          'https://picsum.photos/seed/bloom-feat4-3/800/1600'
        ],
        tech: '统一收口 visualSettings 状态中心，实现壁纸、图标主题与状态栏样式的全局响应式更新。利用 createPortal 将交互浮层约束在手机容器内，确保 UI 层的物理一致性。',
        gameplay: '深度的系统级定制方案。从壁纸美学到应用图标排布，甚至细微到状态栏的时间显示，每一个细节都在定义你与 AI 角色的私密空间。'
      }
    ],
    images: []
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEntered, setIsEntered] = useState(false);
  const [cursorVariant, setCursorVariant] = useState("default");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const wrinkleOpacity = activeTab === 'about' ? 0 : 0.8;

  const handleContentClick = () => {
    // No-op, wrinkle opacity is now based on active tab
  };

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", mouseMove);
    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: "rgba(255, 255, 255, 0.15)",
      border: "1px solid rgba(26, 26, 26, 0.9)",
      backdropFilter: "blur(4px)",
    },
    hover: {
      width: 80,
      height: 80,
      backgroundColor: "rgba(255, 255, 255, 0.3)",
      border: "1px solid rgba(26, 26, 26, 0.1)",
      backdropFilter: "blur(8px)",
    },
    contentHover: {
      width: 64,
      height: 64,
      backgroundColor: "transparent",
      border: "1px dashed rgba(26, 26, 26, 0.6)",
      backdropFilter: "none",
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#1A1A1A] font-sans selection:bg-black selection:text-white relative cursor-none overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-r from-purple-300/20 to-blue-300/20 blur-[80px] animate-[pulse_8s_ease-in-out_infinite] pointer-events-none mix-blend-multiply" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-r from-orange-200/20 to-pink-300/20 blur-[100px] animate-[pulse_10s_ease-in-out_infinite_alternate] pointer-events-none mix-blend-multiply" style={{ animationDelay: '2s' }} />

      {/* Custom Cursor */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[999] hidden md:flex items-center justify-center will-change-transform ${cursorVariant === 'hover' ? 'backdrop-blur-md shadow-sm' : ''}`}
        variants={variants}
        animate={cursorVariant}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%"
        }}
      >
        <AnimatePresence mode="wait">
          {cursorVariant === "default" && (
            <motion.div
              key="search-lens"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Central Crosshair */}
              <div className="w-1 h-1 bg-black/40 rounded-full" />
              
              {/* Lens Handle */}
              <div 
                className="absolute -bottom-2 -right-2 w-3 h-[1.5px] bg-black/90 origin-left rotate-45" 
                style={{ transform: 'rotate(45deg) translateX(4px)' }}
              />
              
              {/* Glass Reflection */}
              <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-white/40 rounded-full blur-[1px]" />
            </motion.div>
          )}
          {cursorVariant === "hover" && (
            <motion.span
              key="hover-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[10px] font-mono text-[#1A1A1A] uppercase tracking-widest font-bold"
            >
              View
            </motion.span>
          )}
          {cursorVariant === "contentHover" && (
            <motion.span
              key="content-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[10px] font-mono text-[#1A1A1A] uppercase tracking-widest font-bold bg-white/80 px-2 py-0.5 rounded-full backdrop-blur-sm"
            >
              Inspect
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isEntered ? (
          <LoginScreen key="login" onEnter={() => setIsEntered(true)} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} setCursorVariant={setCursorVariant} />
            
            {/* Wrinkle Overlay */}
            <div
              className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-1000 ease-out mix-blend-multiply"
              style={{ 
                opacity: wrinkleOpacity * 0.4, // Adjust opacity for realistic paper feel
                backgroundImage: `url('https://images.unsplash.com/photo-1603484477859-abe6a73f9366?q=80&w=2000&auto=format&fit=crop')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'contrast(1.5) grayscale(1)' // Enhance texture contrast and remove color
              }}
            />

            <AnimatePresence mode="wait">
              {activeTab === 'overview' ? (
                <Overview key="overview" onSelectProject={setActiveTab} setCursorVariant={setCursorVariant} onContentClick={handleContentClick} />
              ) : activeTab === 'about' ? (
                <About key="about" setCursorVariant={setCursorVariant} />
              ) : (
                <ProjectDetail 
                  key={activeTab} 
                  project={PROJECTS.find(p => p.id === activeTab)!} 
                  onSelectProject={setActiveTab}
                  setCursorVariant={setCursorVariant}
                  onContentClick={handleContentClick}
                />
              )}
            </AnimatePresence>

            <Footer setCursorVariant={setCursorVariant} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Components ---

const OrbitingNumbers: React.FC = () => {
  const orbits = [
    { radius: 200, duration: 15, tilt: 25, count: 8, color: 'text-black/20' },
    { radius: 320, duration: 25, tilt: -15, count: 12, color: 'text-black/15' },
    { radius: 450, duration: 40, tilt: 10, count: 16, color: 'text-black/10' },
    { radius: 580, duration: 60, tilt: -30, count: 20, color: 'text-black/5' },
    { radius: 720, duration: 80, tilt: 45, count: 24, color: 'text-black/5' },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center perspective-1000 pointer-events-none overflow-hidden">
      <div className="relative preserve-3d w-0 h-0">
        {orbits.map((orbit, i) => (
          <div
            key={i}
            className="absolute preserve-3d animate-orbit"
            style={{
              '--orbit-duration': `${orbit.duration}s`,
              '--orbit-tilt': `${orbit.tilt}deg`,
            } as any}
          >
            {Array.from({ length: orbit.count }).map((_, j) => {
              const angle = (j / orbit.count) * 360;
              return (
                <div
                  key={j}
                  className="absolute preserve-3d"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${orbit.radius}px)`,
                  }}
                >
                  <div className={`text-4xl md:text-7xl font-mono font-bold animate-counter-orbit ${orbit.color}`}
                       style={{ '--orbit-duration': `${orbit.duration}s` } as any}>
                    {Math.floor(Math.random() * 10)}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

const LoginScreen: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800; // 1.8s
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      
      // easeOutExpo curve for that snappy but smooth deceleration
      const easeProgress = rawProgress === 1 ? 1 : 1 - Math.pow(2, -10 * rawProgress);
      
      setProgress(Math.floor(easeProgress * 100));

      if (rawProgress < 1) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(onEnter, 500); // Wait half a second at 100% before exiting
      }
    };

    requestAnimationFrame(animate);
  }, [onEnter]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#F7F7F5] flex flex-col justify-between p-6 md:p-12 text-[#1A1A1A] overflow-hidden"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* 3D Orbiting Background */}
      <OrbitingNumbers />

      {/* Wrinkle Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0 mix-blend-multiply opacity-[0.32]"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1603484477859-abe6a73f9366?q=80&w=2000&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'contrast(1.5) grayscale(1)'
        }}
      />

      {/* Top Bar */}
      <div className="flex justify-between items-start font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-400 relative z-10">
        <div className="flex flex-col gap-1">
          <span className="text-black">作品集 Portfolio</span>
          <span>&copy; 2026</span>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <span className="text-black">状态 Status</span>
          <span>{progress === 100 ? '完成 Complete' : '加载中 Loading'}</span>
        </div>
      </div>

      {/* Center Massive Counter */}
      <div className="flex-1 flex items-center justify-center overflow-hidden relative z-10">
        <motion.div 
          className="relative flex items-baseline"
          exit={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <h1 className="text-[30vw] md:text-[25vw] leading-none font-serif italic tracking-tighter text-black">
            {progress}
          </h1>
          <span className="text-[5vw] md:text-[4vw] font-sans font-light text-gray-400 ml-2 md:ml-4">%</span>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-400 relative z-10">
        <span>环境初始化中 Initializing Environment</span>
        <div className="w-1/3 max-w-[200px] h-[1px] bg-gray-200 overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 bottom-0 bg-black"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

const Navbar: React.FC<{ activeTab: string, setActiveTab: (id: string) => void, setCursorVariant: any }> = ({ activeTab, setActiveTab, setCursorVariant }) => {
  const tabs = [
    { id: 'overview', label: 'Overview', labelZh: '概述' },
    ...PROJECTS.map(p => ({ id: p.id, label: p.navTitle, labelZh: p.navTitleZh })),
    { id: 'about', label: 'About', labelZh: '关于' }
  ];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-[100] flex justify-center px-6 pointer-events-none"
    >
      <div className="bg-white/70 backdrop-blur-2xl border border-white/20 rounded-full p-1.5 flex gap-1 shadow-xl shadow-black/5 pointer-events-auto">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onMouseEnter={() => setCursorVariant("hover")}
              onMouseLeave={() => setCursorVariant("default")}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 flex items-baseline gap-1.5 ${
                isActive ? 'text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-black rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              <span className={`relative z-10 text-[11px] font-normal tracking-widest ${isActive ? 'text-white/80' : 'text-gray-400'}`}>
                {tab.labelZh}
              </span>
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}

const Overview: React.FC<{ onSelectProject: (id: string) => void, setCursorVariant: any, onContentClick: () => void }> = ({ onSelectProject, setCursorVariant, onContentClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zIndex, setZIndex] = useState(10);
  const [shuffleKey, setShuffleKey] = useState(0);

  const bringToFront = () => {
    setZIndex(prev => prev + 1);
    return zIndex;
  };

  const handleShuffle = () => {
    setShuffleKey(prev => prev + 1);
  };

  const getScatterProps = (index: number) => {
    const seed = index + shuffleKey * 10;
    // Use safe defaults if window is not defined yet, though it usually is in useEffect/render
    const isDesktop = typeof window !== 'undefined' && window.innerWidth > 768;
    const rangeX = isDesktop ? 350 : 100;
    const rangeY = isDesktop ? 200 : 150;
    
    const randomX = Math.sin(seed * 1.5) * rangeX;
    const randomY = Math.cos(seed * 2.5) * rangeY;
    const randomRotate = Math.sin(seed) * 15;

    return { x: randomX, y: randomY, rotate: randomRotate };
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen pt-24 pb-24 overflow-hidden relative flex items-center justify-center bg-transparent"
    >
      {/* Background Typography */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden">
        <h1 className="text-[20vw] font-serif italic leading-none whitespace-nowrap">Playground</h1>
        <h1 className="text-[20vw] font-serif italic leading-none whitespace-nowrap">Playground</h1>
      </div>

      <div className="absolute top-32 left-6 md:left-12 pointer-events-none z-0">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">交互式工作台 Interactive Desk</p>
        <h2 className="text-4xl md:text-6xl font-serif italic text-black leading-tight">
          拖拽、放置、<br/> <span className="font-sans font-medium not-italic text-gray-300">探索。</span>
        </h2>
      </div>

      <button
        onClick={handleShuffle}
        onMouseEnter={() => setCursorVariant("hover")}
        onMouseLeave={() => setCursorVariant("default")}
        className="absolute bottom-12 right-6 md:right-12 z-50 px-6 py-3 bg-black text-white rounded-full font-mono text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors shadow-xl flex items-center gap-2"
      >
        <Sparkles size={14} /> 重组桌面 Shuffle Desk
      </button>

      {/* Draggable Sticky Note */}
      <motion.div
        key={`sticky-${shuffleKey}`}
        drag
        dragConstraints={containerRef}
        whileDrag={{ scale: 1.1, cursor: "grabbing" }}
        onPointerDown={(e) => { e.currentTarget.style.zIndex = bringToFront().toString() }}
        initial={{ y: -500, x: -300, rotate: 0 }}
        animate={{ 
          x: -200 + Math.sin(shuffleKey)*50, 
          y: -150 + Math.cos(shuffleKey)*50, 
          rotate: -12 + Math.sin(shuffleKey)*10 
        }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.4 }}
        className="absolute w-56 h-56 bg-white/60 backdrop-blur-xl p-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] cursor-grab flex flex-col justify-center items-center text-center transform-gpu hidden md:flex rounded-3xl border border-white/80"
        style={{ zIndex: 1 }}
        onMouseEnter={() => setCursorVariant("contentHover")}
        onMouseLeave={() => setCursorVariant("default")}
      >
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-gray-200 rounded-full" />
        <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full blur-xl opacity-40 pointer-events-none" />
        <p className="font-sans text-sm text-gray-800 leading-relaxed font-medium z-10">
          “我不是在胡说八道，<br/>我只是在进行高维度的<br/>概率采样。” <br/><br/>
          <span className="text-gray-400 text-xs font-mono">—— 某不愿透露姓名的 LLM</span>
        </p>
      </motion.div>

      {/* Project Cards */}
      <AnimatePresence>
        {PROJECTS.map((project, index) => {
          const scatter = getScatterProps(index);
          return (
            <motion.div
              key={`${project.id}-${shuffleKey}`}
              drag
              dragConstraints={containerRef}
              dragElastic={0.1}
              whileDrag={{ scale: 1.05, cursor: "grabbing" }}
              onPointerDown={(e) => { e.currentTarget.style.zIndex = bringToFront().toString() }}
              initial={{ y: 1000, rotate: 0, scale: 0.5 }}
              animate={{ x: scatter.x, y: scatter.y, rotate: scatter.rotate, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.1 }}
              className="absolute w-[280px] md:w-[360px] bg-white p-4 pb-6 rounded-2xl shadow-2xl cursor-grab border border-black/5 transform-gpu"
              style={{ zIndex: index + 2 }}
              onMouseEnter={() => setCursorVariant("contentHover")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 pointer-events-none">
                <img src={project.cover} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="px-2">
                <div className="flex justify-end items-center mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400">0{index + 1}</span>
                </div>
                <h2 className="text-2xl font-sans font-medium text-black mb-1">
                  {project.title} <span className="font-serif italic text-gray-500 ml-2">{project.titleZh}</span>
                </h2>
                <p className="text-xs text-gray-500 line-clamp-2 mb-6">{project.subtitleZh}</p>
                <button
                  onPointerDown={(e) => e.stopPropagation()} // Prevent drag when clicking button
                  onClick={() => {
                    onContentClick();
                    onSelectProject(project.id);
                  }}
                  className="w-full py-3 bg-[#F7F7F5] hover:bg-black hover:text-white transition-colors rounded-xl text-xs font-mono uppercase tracking-widest flex justify-center items-center gap-2 group"
                >
                  查看详情 (Open Case) <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}



const ProjectDetail: React.FC<{ project: any, onSelectProject: (id: string) => void, setCursorVariant: any, onContentClick: () => void }> = ({ project, onSelectProject, setCursorVariant, onContentClick }) => {
  const [selectedChar, setSelectedChar] = useState<any>(null);
  const [activeVideo, setActiveVideo] = useState<number>(0);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  const [unlockedChars, setUnlockedChars] = useState<any[]>([]);
  const [totalHeat, setTotalHeat] = useState(0);
  const [playerOffset, setPlayerOffset] = useState(0);
  const [expandedGalleryIdx, setExpandedGalleryIdx] = useState<number | null>(null);
  const directoryRef = useRef<HTMLDivElement>(null);
  const currentIndex = PROJECTS.findIndex(p => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  useEffect(() => {
    if (directoryRef.current) {
      const activeItem = directoryRef.current.children[activeVideo] as HTMLElement;
      if (activeItem) {
        setPlayerOffset(activeItem.offsetTop);
      }
    }
  }, [activeVideo]);

  const handleFlipCard = (char: any) => {
    if (unlockedChars.find(u => u.name === char.name)) {
      setSelectedChar(char);
      return;
    }
    
    setUnlockedChars(prev => [...prev, char]);
    setTotalHeat(prev => prev + (char.heatValue || 0));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Background Watermark */}
      <div className="absolute top-32 left-0 w-full overflow-hidden -z-10 pointer-events-none select-none flex">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex whitespace-nowrap opacity-[0.03] text-[20vw] font-serif italic font-bold"
        >
          <span className="pr-16">{project.title}</span>
          <span className="pr-16">{project.title}</span>
          <span className="pr-16">{project.title}</span>
          <span className="pr-16">{project.title}</span>
        </motion.div>
      </div>

      {/* Typographic Hero */}
      <div className="pt-40 md:pt-56 pb-8 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-8 md:mb-16">
            <span className="w-12 h-[1px] bg-black/20"></span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
              {project.navTitle}
            </span>
          </div>
          
          <h1 
            className="text-6xl md:text-[11vw] tracking-tighter leading-[0.85] text-black mb-16 md:mb-24 flex flex-col"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            {project.title.split(' ').map((word, i, arr) => (
              <motion.span 
                key={i} 
                initial={{ x: i % 2 === 0 ? -50 : 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.8, type: "spring" }}
                className={`flex items-baseline gap-6 ${i % 2 !== 0 ? "font-serif italic text-gray-500 ml-12 md:ml-32" : "font-sans font-medium"}`}
              >
                <span className="hover:text-transparent hover:[-webkit-text-stroke:2px_#1A1A1A] transition-all duration-300 cursor-default">{word}</span>
                {i === arr.length - 1 && (
                  <span className="font-serif text-gray-400 text-4xl md:text-6xl tracking-normal font-light">{project.titleZh}</span>
                )}
              </motion.span>
            ))}
          </h1>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-t border-black/10 pt-12">
            <div>
              <p className="text-xl md:text-2xl text-gray-800 font-light max-w-3xl leading-snug font-serif italic mb-2">
                {project.subtitle}
              </p>
              <p className="text-base md:text-lg text-gray-500 font-light max-w-3xl leading-snug font-serif italic">
                {project.subtitleZh}
              </p>
            </div>
            <div className="flex items-center gap-4 text-gray-400 pb-2">
              <span className="font-mono text-xs uppercase tracking-widest">向下滚动 (Scroll)</span>
              <ArrowDown size={20} className="animate-bounce" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-24">
        {/* Description */}
        <div className="mb-32">
          <div className="flex items-baseline gap-4 mb-12">
            <h3 className="text-4xl md:text-5xl font-serif tracking-tight">
              {project.id === 'StarDeam' ? '游戏简介' : '项目挑战'}
            </h3>
            <span className="text-gray-400 font-sans text-xl tracking-widest font-light italic">
              {project.id === 'StarDeam' ? 'Game Synopsis' : 'The Challenge'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Image Column */}
            <div className={`w-full ${(project as any).synopsisImage ? 'lg:col-span-8' : 'hidden'}`}>
              {(project as any).synopsisImage && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="w-full rounded-2xl overflow-hidden shadow-2xl border border-black/5"
                >
                  <img 
                    src={(project as any).synopsisImage} 
                    alt="Game Synopsis" 
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )}
            </div>

            {/* Text & Action Column */}
            <div className={`flex flex-col ${(project as any).synopsisImage ? 'lg:col-span-4' : 'lg:col-span-12'}`}>
              <p className={`text-gray-600 leading-relaxed font-light mb-10 ${(project as any).synopsisImage ? 'text-lg' : 'text-xl md:text-2xl'}`}>
                {project.description}
              </p>
              
              {(project as any).link && (
                <div className="flex flex-col items-start gap-6">
                  <a 
                    href={(project as any).link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white rounded-full font-medium overflow-hidden transition-all hover:scale-105 hover:shadow-xl"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {(project as any).linkText || '访问项目'}
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-black opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  
                  <div className="flex items-start gap-3 p-4 bg-black/5 rounded-xl border border-black/5">
                    <div className="mt-0.5 text-black/40">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    </div>
                    <p className="font-mono text-xs text-black/60 leading-relaxed">
                      初次加载可能需要一些时间，请耐心等待。<br/>
                      Initial loading may take a moment, please be patient.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Characters Section (Chaotic Cards) */}
        {(project as any).characters && project.id !== 'StarDeam' && (
          <div className="mb-32 border-t border-black/10 pt-24 relative">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-12 mb-24">
              <div className="md:w-2/3">
                <div className="flex items-baseline gap-4 mb-8">
                  <h3 className="text-5xl md:text-7xl font-serif italic tracking-tighter">
                    {project.id === 'StarDeam' ? 'Dramatis Personae' : 'AI Character Creators'}
                  </h3>
                  <span className="text-gray-300 font-sans text-2xl tracking-[0.2em] font-light">
                    {project.id === 'StarDeam' ? '登场角色' : 'ai角色创作者'}
                  </span>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-end gap-12">
                  <div className="relative">
                    <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-black font-bold mb-4 flex items-center gap-2">
                      <Flame size={16} className="text-orange-500 fill-orange-500" /> 
                      {project.id === 'StarDeam' ? '全网攻略热度' : 'ai陪伴产品平台热度'}
                    </p>
                    <div className="flex items-baseline gap-4">
                      <motion.span 
                        key={totalHeat}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-7xl md:text-[8rem] font-serif italic leading-none text-black"
                      >
                        {(totalHeat / 10000).toFixed(1)}
                        <span className="text-3xl md:text-4xl not-italic font-sans font-light text-gray-300 ml-2">w</span>
                      </motion.span>
                    </div>
                  </div>

                  <div className="flex-1 max-w-xs pb-4">
                    <div className="flex justify-between items-end mb-3 font-mono text-[10px] uppercase tracking-widest text-gray-400">
                      <span>Progress</span>
                      <span>{project.id === 'StarDeam' ? '30.0w Target' : '35.7w Target'}</span>
                    </div>
                    <div className="w-full h-[2px] bg-black/5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((totalHeat / (project.id === 'StarDeam' ? 300000 : 357000)) * 100, 100)}%` }}
                        className="h-full bg-black"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/3 flex md:justify-end">
                <div className="text-right border-l border-black/10 pl-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-4">已解锁档案 Unlocked Entries</p>
                  <div className="flex items-baseline justify-end gap-2">
                    <span className="text-6xl font-serif italic">{unlockedChars.length}</span>
                    <span className="text-2xl font-sans font-light text-gray-300">/ {(project as any).characters.length}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Layout based on project */}
            {project.id === 'StarDeam' ? (
              <div className="flex flex-col gap-16 w-full max-w-5xl mx-auto">
                {(project as any).characters.map((char: any, idx: number) => (
                  <div key={idx} className="flex flex-col md:flex-row gap-8 md:gap-16 items-center border-b border-black/5 pb-16 last:border-0">
                    <div 
                      className="w-full md:w-1/3 aspect-square overflow-hidden bg-gray-100 rounded-full"
                      onMouseEnter={() => setCursorVariant("contentHover")}
                      onMouseLeave={() => setCursorVariant("default")}
                    >
                      <img src={char.image} alt={char.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-full md:w-2/3">
                      <div className="flex items-baseline gap-4 mb-4">
                        <h4 className="text-4xl md:text-5xl font-serif italic">{char.name}</h4>
                        <span className="font-mono text-xs uppercase tracking-widest text-gray-400">{char.role}</span>
                      </div>
                      <p className="text-xl text-gray-600 font-light leading-relaxed mb-8">{char.desc}</p>
                      
                      <div className="mb-8">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">人物介绍 Character Introduction</p>
                        <p className="text-base text-gray-700 font-sans font-light leading-relaxed">{char.intro}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {char.platforms.map((p: any, i: number) => (
                          <div key={i}>
                            <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2">{p.name}</p>
                            <p className="text-2xl font-serif italic">{p.heat}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
            <div className="relative w-full min-h-[700px] md:min-h-[900px] flex items-center justify-center">
              {/* Background text for flavor */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.015] select-none">
                <h2 className="text-[25vw] font-serif italic leading-none whitespace-nowrap">
                  Classified
                </h2>
              </div>

              <div className="relative w-full max-w-7xl h-full flex flex-wrap justify-center items-center gap-8 md:gap-16">
                {(project as any).characters.map((char: any, idx: number) => {
                  const isUnlocked = unlockedChars.find(u => u.name === char.name);
                  
                  // Chaotic scatter values
                  const rotations = [-18, 14, -10, 22, -14, 18, -6, 12];
                  const transY = [60, -80, 40, -60, 100, -40, 50, -70];
                  const transX = [-50, 70, -30, 60, -80, 30, -20, 50];
                  
                  const rotate = rotations[idx % rotations.length];
                  const ty = transY[idx % transY.length];
                  const tx = transX[idx % transX.length];
                  
                  return (
                  <motion.div 
                    key={idx} 
                    drag
                    dragConstraints={{ left: -400, right: 400, top: -400, bottom: 400 }}
                    dragElastic={0.05}
                    onPointerUp={(e) => {
                      // Only flip if it wasn't a significant drag
                      const target = e.target as HTMLElement;
                      if (target.closest('button')) return; // Don't flip if clicking the button
                      handleFlipCard(char);
                    }}
                    onMouseEnter={() => setCursorVariant("contentHover")}
                    onMouseLeave={() => setCursorVariant("default")}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1, 
                      rotate: rotate, 
                      x: tx, 
                      y: ty,
                      zIndex: isUnlocked ? 40 : 10 + idx
                    }}
                    whileHover={{ 
                      scale: 1.02, 
                      zIndex: 90,
                      transition: { duration: 0.2 }
                    }}
                    whileDrag={{ scale: 1.05, zIndex: 95, cursor: 'grabbing' }}
                    transition={{ type: "spring", stiffness: 150, damping: 20 }}
                    className={`group relative w-[180px] md:w-[240px] aspect-[3/4.5] rounded-lg overflow-hidden shadow-xl transition-shadow duration-500 cursor-grab active:cursor-grabbing ${!isUnlocked ? 'bg-white border border-black/5' : ''}`}
                  >
                    <AnimatePresence mode="wait">
                      {isUnlocked ? (
                        <motion.div
                          key="front"
                          initial={{ rotateY: 90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          className="absolute inset-0"
                        >
                          <img src={char.image} alt={char.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent opacity-90" />
                          
                          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                            <div className="flex justify-between items-end mb-4">
                              <div>
                                <h4 className="text-3xl font-serif italic leading-none mb-1">{char.name}</h4>
                                <p className="font-mono text-[9px] uppercase tracking-widest text-white/50">{char.role}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-mono text-[10px] text-orange-400">+{char.heatDisplay}</p>
                                <p className="font-mono text-[8px] uppercase tracking-tighter text-white/30">Heat</p>
                              </div>
                            </div>
                            
                            <div className="w-full h-[1px] bg-white/10 mb-4" />
                            
                            <button 
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => { e.stopPropagation(); onContentClick(); setSelectedChar(char); }}
                              className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-[10px] font-mono uppercase tracking-widest transition-colors"
                            >
                              View Dossier
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="back"
                          exit={{ rotateY: -90, opacity: 0 }}
                          className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-[#F5F5F3]"
                        >
                          {/* File Folder Aesthetic */}
                          <div className="absolute top-0 left-0 w-1/3 h-8 bg-gray-200/50 rounded-br-xl" />
                          <div className="absolute top-4 right-4 font-mono text-[8px] text-gray-300 uppercase tracking-widest">
                            Top Secret // 2026
                          </div>
                          
                          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm border border-black/5">
                            <Box size={24} className="text-gray-200" />
                          </div>
                          
                          <div className="space-y-2 text-center">
                            <p className="font-serif italic text-2xl text-gray-400">Classified</p>
                            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-gray-300">Neural_Archive_{String(idx + 1).padStart(2, '0')}</p>
                          </div>

                          <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-4">
                            <div className="w-12 h-[1px] bg-gray-200" />
                            <p className="text-[9px] font-mono uppercase tracking-[0.4em] text-gray-300 animate-pulse">Decrypt</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )})}
              </div>
            </div>
            )}
          </div>
        )}

        {/* Videos Section */}
        {(project as any).videos && (
          <div className="mb-40 border-t border-black/10 pt-24">
            <div className="flex items-baseline gap-4 mb-20">
              <h3 className="text-4xl md:text-5xl font-serif italic">Visual Archives</h3>
              <span className="text-gray-400 font-sans text-xl tracking-widest">影像档案</span>
            </div>
            
            <div className="relative grid grid-cols-1 md:grid-cols-12 gap-12">
              {/* Directory (Left) */}
              <div className="md:col-span-4 flex flex-col">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-8 px-2">
                  档案索引 Archive Index / {(project as any).videos.length} Entries
                </div>
                    <div ref={directoryRef} className="space-y-0 relative">
                  {(project as any).videos.map((vid: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onContentClick();
                        setActiveVideo(idx);
                      }}
                      onMouseEnter={() => setCursorVariant("contentHover")}
                      onMouseLeave={() => setCursorVariant("default")}
                      className={`group w-full text-left py-8 border-b border-black/5 transition-all duration-500 flex items-center justify-between px-2 ${
                        activeVideo === idx ? 'text-black' : 'text-gray-400 hover:text-black'
                      }`}
                    >
                      <div className="flex items-baseline gap-6">
                        <span className="font-mono text-xs opacity-50">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex flex-col">
                          <span className={`text-xl md:text-2xl font-serif italic transition-all duration-500 ${activeVideo === idx ? 'translate-x-2' : 'group-hover:translate-x-1'}`}>
                            档案文件 Archive File // {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-widest mt-1 opacity-50">
                            {vid.title} — {vid.platform}
                          </span>
                        </div>
                      </div>
                      
                      <div className="relative w-6 h-6 overflow-hidden">
                        <ArrowUpRight 
                          size={20} 
                          className={`transition-all duration-500 ${
                            activeVideo === idx 
                              ? 'translate-x-0 translate-y-0 opacity-100' 
                              : 'translate-x-[-100%] translate-y-[100%] opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100'
                          }`} 
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Player (Right) */}
              <div className="md:col-span-8 relative">
                <motion.div 
                  animate={{ y: playerOffset }}
                  transition={{ type: "spring", damping: 25, stiffness: 120 }}
                  className="relative"
                >
                  <motion.div 
                    layout
                    className="bg-[#0a0a0a] rounded-3xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.15)] border border-black/5"
                  >
                    {/* Cinematic Aspect Ratio 21:9 */}
                    <div className="aspect-[21/9] bg-black relative overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeVideo}
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0"
                        >
                          <video 
                            src={(project as any).videos[activeVideo].url} 
                            controls={false}
                            autoPlay 
                            muted 
                            loop 
                            className="w-full h-full object-cover" 
                          />
                          {/* Overlay Gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                        </motion.div>
                      </AnimatePresence>

                      {/* Recording Indicator */}
                      <div className="absolute bottom-6 left-6 flex items-center gap-3 z-20">
                        <motion.div 
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                          className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
                          Rec // Archive_{String(activeVideo + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Video Info Label */}
                      <div className="absolute top-6 right-6 z-20">
                        <div className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full">
                          <span className="font-mono text-[9px] uppercase tracking-widest text-white/90">
                            {(project as any).videos[activeVideo].platform}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Caption */}
                  <div className="mt-8 flex justify-between items-start px-2">
                    <div className="max-w-md">
                      <h4 className="text-2xl font-serif italic mb-2">{(project as any).videos[activeVideo].title}</h4>
                      <p className="text-sm text-gray-500 font-sans font-light leading-relaxed">
                        从服务器检索到的机密视觉数据。参与度指标显示出高度的神经共鸣。
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs text-black">{(project as any).videos[activeVideo].views}</p>
                      <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">总播放量 (Total Impressions)</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        )}

        {/* Features Section */}
        {(project as any).features && (
          project.id === 'StarDeam' ? (
            <div className="mb-32 border-t border-black/10 pt-24">
              <div className="flex flex-col items-center text-center mb-16">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4">The World of StarDeam</span>
                <h3 className="text-5xl md:text-7xl font-serif italic text-black mb-6">Vanity Fair Map</h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="h-[1px] w-8 md:w-16 bg-black/20" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-black/60">
                    点击地图上的节点以查看详情 / Click nodes to view details
                  </span>
                  <div className="h-[1px] w-8 md:w-16 bg-black/20" />
                </div>
              </div>
              
              {/* The Map Container - Luxury Editorial Style */}
              <div className="relative w-full h-[500px] md:h-[700px] bg-[#E5E4DF] rounded-3xl overflow-hidden mb-24 border border-black/10 shadow-inner">
                {/* Dynamic Background Image */}
                <img
                  src={activeFeature !== null ? (project as any).features[activeFeature].image : (project as any).cover}
                  className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale mix-blend-multiply transition-opacity duration-1000"
                  alt="Map Background"
                  referrerPolicy="no-referrer"
                />
                {/* Noise Texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay pointer-events-none" />

                {/* Large Watermark */}
                <div className="absolute -bottom-16 -right-12 text-[25vw] font-serif italic text-black/[0.03] pointer-events-none leading-none select-none">
                  星梦之路
                </div>

                {/* Editorial Decorations */}
                <div className="absolute top-8 left-8 md:top-12 md:left-12 flex flex-col gap-1 z-0">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-black/60">图谱 01</span>
                  <span className="font-serif text-xl md:text-2xl text-black/80 tracking-widest">核心演艺圈</span>
                </div>
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 flex flex-col gap-1 z-0">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-black/40">比例尺 1:10000</span>
                  <div className="w-24 h-[1px] bg-black/20 mt-1 relative">
                    <div className="absolute top-[-3px] left-0 w-[1px] h-[7px] bg-black/20" />
                    <div className="absolute top-[-3px] right-0 w-[1px] h-[7px] bg-black/20" />
                    <div className="absolute top-[-3px] left-1/2 w-[1px] h-[7px] bg-black/20" />
                  </div>
                </div>

                {/* Crosshairs */}
                <div className="absolute top-1/4 right-1/4 text-black/20 font-mono text-xs pointer-events-none">+</div>
                <div className="absolute bottom-1/3 left-1/3 text-black/20 font-mono text-xs pointer-events-none">+</div>
                <div className="absolute top-1/2 right-[15%] text-black/20 font-mono text-xs pointer-events-none">+</div>

                {/* SVG Constellation Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M 20 50 L 45 28 L 85 35 L 75 71 Z" stroke="rgba(0,0,0,0.06)" strokeWidth="0.2" fill="rgba(0,0,0,0.02)" />
                  <path d="M 20 50 L 75 71" stroke="rgba(0,0,0,0.06)" strokeWidth="0.2" strokeDasharray="1 1" fill="none" />
                </svg>

                {/* Map Nodes */}
                {[
                  { x: 20, y: 50, label: '起源', labelPos: 'right' },
                  { x: 45, y: 28, label: '浮华', labelPos: 'right' },
                  { x: 75, y: 71, label: '博弈', labelPos: 'left' },
                  { x: 85, y: 35, label: '灵感', labelPos: 'left' }
                ].map((pos, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onContentClick();
                      setActiveFeature(idx);
                      setTimeout(() => {
                        document.getElementById('feature-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 100);
                    }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group flex items-center justify-center z-20 w-24 h-24 cursor-pointer"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  >
                    {/* The Point */}
                    <div className="relative flex items-center justify-center pointer-events-none">
                      <div className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-500 ${activeFeature === idx ? 'bg-black scale-100' : 'bg-black/20 scale-75 group-hover:scale-100 group-hover:bg-black/60'}`} />
                      {activeFeature === idx && (
                        <div className="absolute inset-[-12px] rounded-full border border-black/30 animate-[spin_4s_linear_infinite] border-t-transparent" />
                      )}
                      {/* Outer ring */}
                      <div className={`absolute inset-[-20px] rounded-full border transition-all duration-700 ${activeFeature === idx ? 'border-black/10 scale-100' : 'border-transparent scale-50 group-hover:border-black/5 group-hover:scale-100'}`} />
                    </div>

                    {/* The Label */}
                    <div className={`absolute w-max pointer-events-none transition-all duration-500 ${
                      pos.labelPos === 'right'
                        ? `left-12 text-left ${activeFeature === idx ? 'opacity-100 translate-x-0' : 'opacity-40 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`
                        : `right-12 text-right ${activeFeature === idx ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`
                    }`}>
                      <div className={`flex items-baseline gap-2 ${pos.labelPos === 'right' ? 'justify-start' : 'justify-end flex-row-reverse'}`}>
                        <span className="font-mono text-[9px] text-black/40">0{idx + 1}</span>
                        <span className="font-serif text-xl md:text-2xl text-black tracking-widest">{pos.label}</span>
                      </div>
                      <div className="font-mono text-[9px] tracking-widest text-black/50 mt-0.5">
                        {(project as any).features[idx].title.split(' ')[0]}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Expanded Details Section - Long Flowing Editorial (Text + Image Paired) */}
              <div id="feature-details" className="w-full scroll-mt-32 pt-16">
                <AnimatePresence mode="wait">
                  {activeFeature !== null && (
                    <motion.div
                      key={activeFeature}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -40 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="max-w-7xl mx-auto px-4 md:px-8"
                    >
                      {/* 标题区域：大留白，无边框 */}
                      <div className="flex flex-col md:flex-row items-baseline gap-6 md:gap-12 mb-32 md:mb-48 border-b border-black/10 pb-16">
                        <span className="font-serif text-6xl md:text-8xl text-black/10 select-none">
                          0{activeFeature + 1}
                        </span>
                        <h4 className="text-4xl md:text-6xl lg:text-7xl font-serif text-black tracking-widest">
                          {(project as any).features[activeFeature].title}
                        </h4>
                      </div>

                      {/* Section 1: 核心玩法 (Text Left, Image Right) */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center mb-32 md:mb-48">
                        <div className="md:col-span-5 md:col-start-1">
                          <h5 className="font-mono text-sm tracking-[0.3em] text-gray-400 mb-8 md:mb-12">核心玩法</h5>
                          <p className="text-2xl md:text-3xl text-black/90 font-light leading-[1.8] tracking-wide">
                            {(project as any).features[activeFeature].gameplay}
                          </p>
                        </div>
                        <div className="md:col-span-7">
                          <div className="w-full aspect-[16/9] overflow-hidden bg-gray-100">
                            <img 
                              src={(project as any).features[activeFeature].image} 
                              alt="核心玩法"
                              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-1000" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 2: 技术架构 (Image Left, Text Right) */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center mb-32 md:mb-48">
                        <div className="md:col-span-7 md:order-1 order-2">
                          <div className="w-full aspect-[16/9] overflow-hidden bg-gray-100">
                            <img 
                              src={`https://picsum.photos/seed/stardeam-tech-${activeFeature}/1600/900`} 
                              alt="技术架构"
                              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-1000" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-5 md:order-2 order-1">
                          <h5 className="font-mono text-sm tracking-[0.3em] text-gray-400 mb-8 md:mb-12">技术架构</h5>
                          <p className="text-lg md:text-xl text-gray-600 font-light leading-[2.2] tracking-wide">
                            {(project as any).features[activeFeature].tech}
                          </p>
                        </div>
                      </div>

                      {/* Section 3: 设计哲学 (Text Left, Image Right) */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center mb-32 md:mb-40">
                        <div className="md:col-span-5 md:col-start-1">
                          <h5 className="font-mono text-sm tracking-[0.3em] text-gray-400 mb-8 md:mb-12">设计哲学</h5>
                          <p className="text-lg md:text-xl text-gray-600 font-light leading-[2.2] tracking-wide">
                            通过极简的视觉语言与深度的数值逻辑，构建一个真实且残酷的演艺圈生态。每一次交互都将引发蝴蝶效应，塑造独一无二的星途轨迹。抛弃繁杂的界面边框，让文字与图像本身成为视觉的主体，呈现最纯粹的沉浸感。
                          </p>
                        </div>
                        <div className="md:col-span-7">
                          <div className="w-full aspect-[16/9] overflow-hidden bg-gray-100">
                            <img 
                              src={`https://picsum.photos/seed/stardeam-design-${activeFeature}/1600/900`} 
                              alt="设计哲学"
                              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-1000" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* 底部留白与分割线 */}
                      <div className="w-full h-[1px] bg-black/10 mb-24" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : project.id === 'bloom' ? (
            <div className="space-y-32 md:space-y-48 mb-32">
              {(project as any).features.map((feat: any, idx: number) => {
                const isExpanded = expandedGalleryIdx === idx;
                const isOtherExpanded = expandedGalleryIdx !== null && expandedGalleryIdx !== idx;
                
                return (
                <motion.div 
                  layout 
                  key={idx} 
                  className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 lg:gap-24 items-center transition-opacity duration-500 ${isOtherExpanded ? 'opacity-20 pointer-events-none' : ''}`}
                >
                  
                  {/* Image Column */}
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`flex justify-center ${isExpanded ? 'w-full' : 'w-full md:w-1/2'}`}
                  >
                    <motion.div 
                      layout
                      className="relative w-full cursor-pointer group"
                      onClick={() => feat.gallery && setExpandedGalleryIdx(isExpanded ? null : idx)}
                    >
                      <div className="overflow-x-auto hide-scrollbar w-full py-4 safe-center">
                        <div className="flex gap-6 px-4 w-max items-center">
                          <motion.img 
                            layout
                            src={feat.image} 
                            alt={feat.title} 
                            className={`shrink-0 h-[400px] md:h-[480px] aspect-[9/16] object-cover drop-shadow-2xl rounded-[2rem] border-[4px] border-gray-900 transition-transform duration-500 ${!isExpanded ? 'group-hover:scale-[1.02]' : ''}`} 
                            referrerPolicy="no-referrer" 
                          />
                          <AnimatePresence mode="popLayout">
                            {isExpanded && feat.gallery && feat.gallery.map((img: string, i: number) => (
                              <motion.img 
                                key={i}
                                layout
                                initial={{ opacity: 0, x: -40, scale: 0.95, filter: 'blur(4px)' }}
                                animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, x: -40, scale: 0.95, filter: 'blur(4px)' }}
                                transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                                src={img} 
                                alt={`${feat.title} ${i}`} 
                                className="shrink-0 h-[400px] md:h-[480px] aspect-[9/16] object-cover drop-shadow-2xl rounded-[2rem] border-[4px] border-gray-900" 
                                referrerPolicy="no-referrer" 
                              />
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                      
                      {/* Hint Text */}
                      {feat.gallery && (
                        <motion.div layout className="mt-4 text-center w-full flex justify-center h-6 overflow-hidden">
                          <AnimatePresence mode="wait">
                            {!isExpanded ? (
                              <motion.span 
                                key="expand-hint"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ duration: 0.3 }}
                                className="inline-flex items-center gap-2 text-[12px] font-mono tracking-widest text-gray-400 uppercase transition-colors group-hover:text-gray-600"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
                                点击图片查看更多
                              </motion.span>
                            ) : (
                              <motion.span 
                                key="collapse-hint"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ duration: 0.3 }}
                                className="inline-flex items-center gap-2 text-[12px] font-mono tracking-widest text-gray-400 uppercase transition-colors hover:text-gray-600"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
                                点击图片收起
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>

                  {/* Text Column */}
                  <AnimatePresence mode="popLayout">
                    {!isExpanded && (
                      <motion.div 
                        layout
                        initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50, filter: 'blur(8px)' }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className={`w-full md:w-1/2 space-y-12`}
                      >
                        <div>
                          <div className="font-mono text-sm text-gray-400 mb-6">0{idx + 1}</div>
                          <h3 className="text-4xl md:text-5xl font-serif italic text-black mb-6 leading-tight">{feat.title}</h3>
                        </div>

                        <div className="space-y-10">
                          <div>
                            <h4 className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-4">核心玩法 Core Gameplay</h4>
                            <p className="text-lg text-gray-600 leading-relaxed font-light">{feat.gameplay}</p>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-4">技术实现 Technical Implementation</h4>
                            <p className="text-base text-gray-500 leading-relaxed font-light">{feat.tech}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )})}
            </div>
          ) : (
            <div className="space-y-24 md:space-y-40 mb-32">
              {(project as any).features.map((feat: any, idx: number) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                  <motion.div 
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`md:col-span-7 ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2'} flex justify-center`}
                  >
                    {(project as any).isMobileMockup ? (
                      <div className="relative w-full max-w-[320px] aspect-[9/19.5] bg-black rounded-[3rem] p-2 shadow-2xl border border-gray-800">
                        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-10">
                          <div className="w-32 h-6 bg-black rounded-b-3xl"></div>
                        </div>
                        <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-gray-100 relative">
                          <img src={feat.image} alt={feat.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-[2rem] overflow-hidden bg-gray-100 aspect-[4/3] shadow-sm w-full">
                        <img src={feat.image} alt={feat.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: idx % 2 === 0 ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`md:col-span-5 ${idx % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}
                  >
                    <h3 className="text-3xl font-serif italic mb-8">{feat.title}</h3>
                    <div className="space-y-8">
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-3">策略拆解 (Strategy Breakdown)</h4>
                        <p className="text-lg text-gray-600 leading-relaxed font-light">{feat.tech}</p>
                      </div>
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-3">核心玩法 Core Gameplay</h4>
                        <p className="text-lg text-gray-600 leading-relaxed font-light">{feat.gameplay}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Gallery */}
        {project.images && project.images.length > 0 && (
          <div className="space-y-16 md:space-y-32">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full overflow-hidden rounded-[2rem] bg-gray-100"
            >
              <img src={project.images[0]} alt="" className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="order-2 md:order-1"
              >
                <h3 className="text-3xl md:text-4xl font-serif italic mb-8">设计系统 (Design System)</h3>
                <p className="text-xl text-gray-600 leading-relaxed font-light">
                  我们开发了一套跨平台的综合设计系统。从字体排印、色彩方案到组件库，每一个细节都经过精心打磨，在保持独特美感的同时，确保了品牌的一致性。
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="order-1 md:order-2 w-full aspect-[4/5] overflow-hidden rounded-[2rem] bg-gray-100"
              >
                <img src={project.images[1]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full overflow-hidden rounded-[2rem] bg-gray-100"
            >
              <img src={project.images[2]} alt="" className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        )}

        {/* Next Project */}
        <div className="mt-32 pt-24 border-t border-black/10 text-center pb-12">
          <p className="text-gray-400 font-mono text-sm uppercase tracking-widest mb-6">下一个项目 (Next Project)</p>
          <button 
            onClick={() => {
              onContentClick();
              onSelectProject(nextProject.id);
            }}
            className="group inline-block"
          >
            <h2 className="text-5xl md:text-7xl font-serif italic text-black group-hover:opacity-60 transition-opacity">
              {nextProject.title}
            </h2>
            <div className="h-[1px] w-0 bg-black group-hover:w-full transition-all duration-500 mt-4 mx-auto"></div>
          </button>
        </div>
      </div>

      {/* Character Modal */}
      <AnimatePresence>
        {selectedChar && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/60 backdrop-blur-xl"
            onClick={() => setSelectedChar(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              className="bg-white w-full max-w-3xl rounded-[1.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row relative max-h-[85vh] z-[110]"
              onClick={e => e.stopPropagation()}
            >
              {/* Left: Card Image */}
              <div className="md:w-[35%] relative aspect-[3/4] md:aspect-auto h-48 md:h-auto shrink-0">
                <img src={selectedChar.image} alt={selectedChar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              {/* Right: Details */}
              <div className="md:w-[65%] p-6 md:p-10 flex flex-col bg-gray-50 overflow-y-auto">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400">{selectedChar.role}</p>
                  <button 
                    onClick={() => setSelectedChar(null)} 
                    className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-all hover:scale-110 active:scale-95 shadow-lg"
                  >
                    <X size={20} />
                  </button>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif italic mb-6">{selectedChar.name}</h2>
                
                <div className="mb-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">平台热度 Platform Heat</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedChar.platforms.map((p: any, i: number) => (
                      <div key={i} className="bg-white p-3 rounded-lg border border-black/5 shadow-sm">
                        <p className="text-[11px] font-sans font-medium text-gray-800 mb-0.5">{p.name}</p>
                        <p className="font-mono text-base text-black">{p.heat}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-gray-600 font-sans font-light leading-relaxed mb-8 text-base">
                  {selectedChar.desc}
                </p>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">人物介绍 Character Introduction</h4>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-700 font-sans font-light leading-relaxed">
                      {selectedChar.intro}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  );
}

const About: React.FC<{ setCursorVariant: any }> = ({ setCursorVariant }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="pt-32 pb-32 relative z-10 min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Left: Typography & Text */}
          <div className="w-full md:w-1/2">
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-7xl md:text-[9rem] leading-[0.85] font-serif italic tracking-tighter text-black mb-12"
            >
              Hi,<br/>
              <span className="font-sans not-italic font-light text-5xl md:text-7xl tracking-tight text-gray-800">I'm a Creator.</span>
            </motion.h1>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-8 text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-lg"
            >
              <p>
                我是一个在碳基生物和硅基逻辑之间反复横跳的<strong className="font-serif italic text-black font-medium text-2xl">数字工匠</strong>。
              </p>
              <p>
                日常把咖啡因转化为像素和代码。我的 BUG 制造率高达 99.9%（剩下的 0.1% 是 Feature），对 AI 的依赖度已经到了让我忘记如何手写正则的地步。
              </p>
              <p>
                但我依然会为了 1px 的对齐纠结一整天，因为我相信，<span className="text-black font-medium">设计是让智慧变得可见的过程</span>，哪怕偶尔伴随着纯粹的混乱。
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-16 pt-8 border-t border-black/10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">
                Current Status // Online & Overthinking
              </p>
            </motion.div>
          </div>

          {/* Right: Photo */}
          <div className="w-full md:w-1/2 relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-2xl"
              onMouseEnter={() => setCursorVariant("contentHover")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              <img 
                src="https://picsum.photos/seed/portrait/800/1066" 
                alt="Portrait" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

const Footer: React.FC<{ setCursorVariant: any }> = ({ setCursorVariant }) => {
  return (
    <footer className="bg-[#1A1A1A] text-white py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div>
          <h2 
            className="text-4xl md:text-6xl font-serif italic mb-8"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            让我们一起，<br/>创造些什么。
          </h2>
          <a 
            href="mailto:hello@example.com" 
            className="text-xl border-b border-white/30 pb-1 hover:border-white transition-colors"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            hello@example.com
          </a>
        </div>
        
        <div className="flex gap-6">
          <a 
            href="#" 
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            <Twitter size={20} />
          </a>
          <a 
            href="#" 
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            <Github size={20} />
          </a>
          <a 
            href="#" 
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}



