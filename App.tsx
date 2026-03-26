import React, { useEffect, useState } from 'react';
import { Background3D } from './components/Background3D';
import { WanwuCanvas } from './components/WanwuCanvas';
import { ShowcaseDock } from './components/ShowcaseDock';
import { BusinessPlanModal } from './components/BusinessPlanModal';
import { BlackHole } from './components/BlackHole';
import { NewsPage } from './components/NewsPage';
import { TeamPage } from './components/TeamPage';
import { MusicPlayer } from './components/MusicPlayer';
import { DemoApplicationModal } from './components/DemoApplicationModal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- Reusable UI Components ---
const GlassPanel: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({ children, className = '', style }) => (
  <div style={style} className={`bg-[rgba(10,10,12,0.7)] backdrop-blur-xl border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-400 hover:border-white/20 hover:bg-[rgba(30,30,35,0.8)] hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${className}`}>
    {children}
  </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
    {children}
  </h2>
);

// --- Team Data ---
const CORE_TEAM = [
    { name: '马铭涛', role: 'CEO', initial: '马', desc: '浙大智能教育研究中心AURA项目负责人。教育与AI领域连续创业者，WAIC FUTURE TECH 2024-2025。', color: 'blue' },
    { name: '黄杰铭', role: 'CTO', initial: '黄', desc: '香港理工大学硕士。专注于深度学习与大模型研究，获多项国家级荣誉，负责核心算法与工程研发。', color: 'blue' },
    { name: '钱小一', role: 'Chief Scientist', initial: '钱', desc: '浙大数学学士/上交博士。解构主义AI科学家，北冥实验室创始人，著有《思维工程》，专注通用Agent研究。', color: 'blue' },
    { name: '王奥博', role: 'Data Lead', initial: '王', desc: '国家科创专利获得者。曾为百度、字节跳动提供数据供给与模型训练服务。', color: 'blue' },
    { name: '陈开源', role: 'CMO', initial: '陈', desc: '资深全案营销专家，千万粉丝操盘手。开发具身直播机器人，结合数字化策略构建品牌新媒体传播体系。', color: 'blue' },
    { name: '卢周扬', role: 'Product & UX', initial: '卢', desc: '约克大学数字媒体硕士。连续创业者，Story Crafter Studio创始人。深耕AI叙事与交互设计，曾在Bybit等知名企业主导产品体验设计。', color: 'blue' }
];

const RESEARCH_TEAM = [
    { name: '张卓群', role: 'Research Fellow', initial: '张', desc: '北师大教育学硕士/芬兰东芬兰大学交换学者。现任都柏林理工大学助理研究员。主导"Try Five+"太空探索项目。', color: 'purple' },
    { name: '张月', role: 'Tech & Curriculum', initial: '张', desc: '北航保研/天津师大教育技术。技术研发与项目领导力，主导国家级"云上学堂"，精通VR/UE5虚拟校园搭建。', color: 'purple' },
    { name: '朱紫博', role: 'Research Assistant', initial: '朱', desc: '哈佛教育学院硕士/罗格斯心理学学士。哈佛BRIDGES实验室研究助理。专注双语学习与读写能力实证研究。', color: 'purple' },
    { name: '严晓旭', role: 'Curriculum Expert', initial: '严', desc: '都柏林圣三一学院戏剧教育硕士。国内顶尖戏剧x读写xSEL融合课程专家。曾任壹基金特聘顾问。', color: 'purple' }
];

const TeamCard: React.FC<{ member: any }> = ({ member }) => (
    <div className="w-[320px] flex-shrink-0 p-8 mx-4 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-white/30 backdrop-blur-md transition-all duration-500 group hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:-translate-y-2 relative overflow-hidden">
        {/* Glass Shine Effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        <div className="flex items-center gap-5 mb-6">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-black flex items-center justify-center text-2xl font-serif border border-white/10 text-white shadow-lg group-hover:scale-110 transition-transform duration-500 group-hover:shadow-${member.color}-500/30`}>
                {member.initial}
            </div>
            <div>
                <div className="font-bold text-white text-xl">{member.name}</div>
                <span className={`text-[10px] font-bold ${member.color === 'blue' ? 'text-blue-400 border-blue-500/30 bg-blue-500/10' : 'text-purple-400 border-purple-500/30 bg-purple-500/10'} border px-2 py-0.5 rounded-full uppercase tracking-wider`}>
                    {member.role}
                </span>
            </div>
        </div>
        <div className="text-sm text-white/50 leading-relaxed group-hover:text-white/80 transition-colors">
            {member.desc}
        </div>
    </div>
);

export const App: React.FC = () => {
  const [isBPModalOpen, setIsBPModalOpen] = useState<boolean | number>(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [showNews, setShowNews] = useState(false);
  const [showTeam, setShowTeam] = useState(false);
  const [isHandbookNoticeOpen, setIsHandbookNoticeOpen] = useState(false);

  const scrollToPageTop = () => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  };

  const openTeamPage = () => {
    setShowNews(false);
    setShowTeam(true);
    scrollToPageTop();
  };

  const openNewsPage = () => {
    setShowTeam(false);
    setShowNews(true);
    scrollToPageTop();
  };

  useEffect(() => {
    if (showNews || showTeam) return;

    // Hero Parallax
    gsap.to("#hero-overlay", {
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "500px top",
        scrub: true
      },
      opacity: 0,
      scale: 1.5, // Magnify and dissipate
      y: 0 // Stay in place
    });

    // Main Content Reveal
    gsap.fromTo("#main-content", 
       { opacity: 0, y: 100 },
       {
         opacity: 1, 
         y: 0,
         scrollTrigger: {
            trigger: "body",
            start: "1000px top",
            end: "1500px top",
            scrub: true
         }
       }
    );

    // Reveal Animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const elements = section.querySelectorAll('.reveal-up');
      gsap.fromTo(elements, 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          }
        }
      );
    });

    // PDAL Timeline
    const steps = document.querySelectorAll('.pdal-step');
    gsap.fromTo(steps, 
      { x: -50, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.5, stagger: 0.2, ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: "#pdal-steps",
          start: "top 70%"
        }
      }
    );
  }, [showNews, showTeam]);

  if (showTeam) {
    return (
      <TeamPage
        onBack={() => setShowTeam(false)}
        coreTeam={CORE_TEAM.filter((member) => member.name !== '陈开源')}
        supportTeam={RESEARCH_TEAM}
      />
    );
  }

  if (showNews) {
    return <NewsPage onBack={() => setShowNews(false)} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#030305] text-white relative overflow-hidden">
      {/* Inject Custom Keyframes for Marquee */}
      <style>{`
        @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
        }
        .animate-scroll-left {
            animation: scroll-left 60s linear infinite;
        }
        .animate-scroll-right {
            animation: scroll-right 60s linear infinite;
        }
        .pause-on-hover:hover {
            animation-play-state: paused;
        }
      `}</style>

      <Background3D />
      <MusicPlayer />
      
      <BusinessPlanModal isOpen={isBPModalOpen !== false} onClose={() => setIsBPModalOpen(false)} initialSlide={isBPModalOpen !== false && typeof isBPModalOpen === 'number' ? isBPModalOpen : 0} />
      <DemoApplicationModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      {isHandbookNoticeOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#090d16] p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div className="mx-auto w-10 h-10 rounded-xl border border-blue-300/30 bg-blue-500/10 flex items-center justify-center mb-4">
              <i className="ph-bold ph-book-open text-blue-300" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AURA文化手册</h3>
            <p className="text-sm text-white/65 mb-5">暂未开放</p>
            <button
              onClick={() => setIsHandbookNoticeOpen(false)}
              className="px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold tracking-[0.12em] uppercase hover:bg-blue-500 hover:text-white transition-all"
            >
              知道了
            </button>
          </div>
        </div>
      )}

      {/* NAVIGATION */}
      <nav className="fixed w-full z-50 top-0 px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-500">
                  <i className="ph-bold ph-infinity text-xl text-white"></i>
              </div>
              <div className="flex flex-col">
                  <span className="text-lg font-bold leading-none tracking-tight text-white">AURA</span>
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-400 leading-none mt-1 group-hover:text-white transition-colors">AI EDU</span>
              </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium backdrop-blur-md bg-black/30 px-8 py-3 rounded-full border border-white/5 text-white">
              <a href="#philosophy" className="opacity-60 hover:opacity-100 hover:text-blue-400 transition-all">理念</a>
              <a href="#methodology" className="opacity-60 hover:opacity-100 hover:text-blue-400 transition-all">PDAL模型</a>
              <a href="#product" className="opacity-60 hover:opacity-100 hover:text-blue-400 transition-all">万物画布</a>
              <a href="#showcase" className="opacity-60 hover:opacity-100 hover:text-blue-400 transition-all">课例</a>
              <button onClick={openTeamPage} className="opacity-60 hover:opacity-100 hover:text-blue-400 transition-all">
                团队
              </button>
              <button onClick={openNewsPage} className="opacity-60 hover:opacity-100 hover:text-blue-400 transition-all">
                动态
              </button>
          </div>
          <div className="flex gap-4">
              <button 
                onClick={() => setIsBPModalOpen(0)}
                className="hidden md:flex items-center gap-2 px-5 py-3 rounded-full bg-blue-500/10 border border-blue-500/50 text-blue-400 hover:bg-blue-500 hover:text-white transition-all font-bold text-xs uppercase tracking-wider animate-glow-pulse"
              >
                  <i className="ph-bold ph-presentation-chart"></i>
                  合作者关系
              </button>
              <button 
                  onClick={() => setIsHandbookNoticeOpen(true)}
                  className="bg-white text-black px-6 py-3 rounded-full hover:bg-blue-500 hover:text-white transition-all font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
              >
                  AURA文化手册
              </button>
          </div>
      </nav>

      {/* HERO */}
      <div id="hero-overlay" className="fixed top-0 left-0 w-full h-screen z-10 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-center max-w-5xl px-4 relative z-10 pointer-events-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]"></div>
                  <span className="text-xs font-medium text-white/80 tracking-wide">浙江大学智能教育研究中心</span>
              </div>

              <h1 className="flex flex-col items-center justify-center text-6xl md:text-[7rem] lg:text-[8rem] leading-[1.1] md:leading-[0.9] font-bold tracking-tighter mb-8 relative">
                  <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">给与孩子驾驭</span>
                  <span className="font-serif italic bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600">无限的力量</span>
              </h1>
              
              <div className="flex flex-col md:flex-row gap-12 justify-center items-center mt-12 text-left">
                  <div className="w-64 group cursor-default">
                      <div className="text-xs text-white/30 uppercase tracking-widest mb-2 group-hover:text-white transition-colors">Past Paradigm</div>
                      <div className="text-2xl font-bold text-white/60 group-hover:text-white transition-colors">0 <i className="ph-bold ph-arrow-right text-sm mx-1"></i> 101</div>
                      <div className="h-0.5 w-full bg-white/10 mt-4 relative overflow-hidden">
                          <div className="absolute top-0 left-0 h-full w-1/3 bg-white/50"></div>
                      </div>
                  </div>
                  <div className="w-64 group cursor-default">
                      <div className="text-xs text-blue-400/60 uppercase tracking-widest mb-2 group-hover:text-blue-400 transition-colors">Future Paradigm</div>
                      <div className="text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">∞ <i className="ph-bold ph-arrow-right text-sm mx-1"></i> ∞</div>
                      <div className="h-0.5 w-full bg-blue-900/30 mt-4 relative overflow-hidden">
                          <div className="absolute top-0 left-0 h-full w-full bg-blue-500 animate-[loading_2s_ease-in-out_infinite]"></div>
                      </div>
                  </div>
              </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-white to-transparent"></div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-white">Scroll</span>
          </div>
      </div>

      {/* MAIN CONTENT */}
      <div id="main-content" className="relative z-20 mt-[1500px] bg-gradient-to-b from-transparent via-[#030305] to-[#030305] px-4 md:px-8">
          
          {/* PROJECT OVERVIEW */}
          <section id="overview" className="max-w-5xl mx-auto py-24 text-center border-b border-white/5">
              <div className="reveal-up">
                  <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white flex items-center justify-center gap-3">
                      <i className="ph-fill ph-info text-blue-500"></i>
                      项目概况
                  </h2>
                  <p className="text-lg md:text-xl text-white/70 leading-loose">
                      <span className="text-white font-bold">AURA AI EDU</span> 是应对 AI 时代教育变革的综合解决方案，<br className="hidden md:block" />
                      联合 <span className="text-blue-400 font-bold">浙江大学智能教育研究中心</span> 共同构建。 <br/><br/>
                      我们通过独创的 <span className="text-purple-400 font-bold">PDAL 学习模型</span> 与 <span className="text-blue-400 font-bold">“万物画布”AI 协同平台</span>，<br className="hidden md:block" />
                      培养青少年AI时代核心竞争力。
                  </p>
              </div>
          </section>

          {/* PHILOSOPHY */}
          <section id="philosophy" className="max-w-7xl mx-auto py-32 border-b border-white/5">
              <div className="reveal-up">
                  <SectionTitle>培养孩子AI 时代真正需要的<br/><span className="text-blue-500">三种“元能力”</span></SectionTitle>
                  <p className="text-xl text-white/50 max-w-2xl">当知识不再稀缺，教育的根本任务从“知识复现”转向“创造性认知”。</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
                  {[
                    { icon: "ph-compass", color: "text-blue-400", bg: "bg-blue-500/10", hover: "hover:shadow-blue-500/20", title: "探究式认知", sub: "Inquiry-based", desc: "在不确定性中，通过高质量提问定位问题，从无限信息中锚定价值方向。" },
                    { icon: "ph-atom", color: "text-purple-400", bg: "bg-purple-500/10", hover: "hover:shadow-purple-500/20", title: "第一性原理", sub: "First Principles", desc: "穿透表象。将复杂问题拆解为最基本的元素，并以此为基础进行重构和创新的深度思考。" },
                    { icon: "ph-robot", color: "text-pink-400", bg: "bg-pink-500/10", hover: "hover:shadow-pink-500/20", title: "人机协同创造力", sub: "Co-Creativity", desc: "驾驭 AI。以人类的意图、审美为方向盘，调用 AI 引擎共同解决现实问题。" }
                  ].map((card, i) => (
                    <GlassPanel key={i} className={`p-10 rounded-3xl relative overflow-hidden group ${card.hover}`}>
                        <div className={`absolute -right-10 -top-10 w-40 h-40 ${card.bg} rounded-full blur-3xl group-hover:opacity-100 transition-opacity`}></div>
                        <i className={`ph-duotone ${card.icon} text-4xl ${card.color} mb-6 group-hover:scale-110 transition-transform duration-300 block`}></i>
                        <h3 className="text-2xl font-bold mb-2 text-white">{card.title}</h3>
                        <p className="text-sm text-white/40 font-mono mb-6 uppercase tracking-wider">{card.sub}</p>
                        <p className="text-white/70 leading-relaxed">{card.desc}</p>
                    </GlassPanel>
                  ))}
              </div>
          </section>

          {/* SHOWCASE DOCK */}
          <section id="showcase" className="max-w-7xl mx-auto py-32 border-b border-white/5">
              <div className="text-center mb-16 reveal-up">
                  <SectionTitle>体验课例 Dock</SectionTitle>
                  <p className="text-white/60">点击下方课程卡片了解课程全流程</p>
              </div>
              <ShowcaseDock />
          </section>

          {/* METHODOLOGY */}
          <section id="methodology" className="max-w-7xl mx-auto py-32 border-b border-white/5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <div className="order-2 lg:order-1">
                      <div className="reveal-up">
                          <div className="inline-block px-3 py-1 rounded border border-purple-500/30 text-purple-400 text-xs font-bold tracking-widest mb-6 uppercase bg-purple-500/5">Core Engine</div>
                          <SectionTitle>PDAL 智能教育模型</SectionTitle>
                          <p className="text-lg text-white/60 mb-10 leading-relaxed">借鉴 AI 强化学习 (RL) 的逻辑，构建符合人类认知规律的学习闭环。每一堂课，都是一次对“元能力”模型的参数优化。</p>
                      </div>

                      <div className="space-y-4" id="pdal-steps">
                          {[
                            { l: "P", title: "Perception 感知", desc: "以极具代入感的“问题情境”驱动。", c: "text-blue-500" },
                            { l: "D", title: "Decision 决策", desc: "与 AI Agent 深度思辨，筛选信息，决策路径。", c: "text-purple-500" },
                            { l: "A", title: "Action 行动", desc: "人机协同，将抽象思想物化为可视作品。", c: "text-pink-500" },
                            { l: "L", title: "Learning 内化", desc: "真实反馈与认知升华，完成闭环。", c: "text-green-500" }
                          ].map((step, i) => (
                            <div key={i} className="pdal-step p-6 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors cursor-default group">
                                <div className="flex items-center gap-4">
                                    <span className={`text-3xl font-bold ${step.c} opacity-50 group-hover:opacity-100`}>{step.l}</span>
                                    <div>
                                        <h4 className="text-white font-bold">{step.title}</h4>
                                        <p className="text-sm text-white/50">{step.desc}</p>
                                    </div>
                                </div>
                            </div>
                          ))}
                      </div>
                  </div>

                  <div className="order-1 lg:order-2 h-[500px] relative flex items-center justify-center reveal-up">
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-[100px] opacity-50"></div>
                      
                      {/* Central "Meta-Competence" Star Sphere */}
                      <div className="absolute z-10 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#1a1a1a] to-black border border-blue-500/30 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.3)] relative overflow-hidden group">
                              {/* Inner Glow */}
                              <div className="absolute inset-0 bg-blue-500/10 animate-pulse"></div>
                              <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-400/20 blur-xl rounded-full"></div>
                              
                              <i className="ph-fill ph-sparkle text-2xl text-blue-400 mb-1 animate-[pulse_3s_infinite]"></i>
                              <span className="text-xl font-bold text-white tracking-widest relative z-10">元能力</span>
                              <span className="text-[8px] text-white/30 uppercase tracking-wider scale-90">Meta-Ability</span>
                          </div>
                          
                          {/* Orbiting particles around the core */}
                          <div className="absolute w-48 h-48 border border-white/5 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none">
                              <div className="absolute top-0 left-1/2 w-1 h-1 bg-white/50 rounded-full shadow-[0_0_5px_white]"></div>
                          </div>
                      </div>

                      <div className="relative w-[400px] h-[400px] border border-white/10 rounded-full animate-[spin_30s_linear_infinite]">
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#030305] p-4 border border-blue-500/50 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                              <i className="ph-fill ph-eye text-3xl text-blue-500"></i>
                          </div>
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-[#030305] p-4 border border-pink-500/50 rounded-2xl shadow-[0_0_30px_rgba(236,72,153,0.4)]">
                              <i className="ph-fill ph-lightning text-3xl text-pink-500"></i>
                          </div>
                          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#030305] p-4 border border-green-500/50 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                              <i className="ph-fill ph-arrows-clockwise text-3xl text-green-500"></i>
                          </div>
                          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-[#030305] p-4 border border-purple-500/50 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                              <i className="ph-fill ph-brain text-3xl text-purple-500"></i>
                          </div>
                          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                              <circle cx="50%" cy="50%" r="49%" stroke="url(#grad1)" strokeWidth="1" fill="none" />
                              <defs>
                                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
                                      <stop offset="100%" stopColor="#a855f7" stopOpacity="1" />
                                  </linearGradient>
                              </defs>
                          </svg>
                      </div>
                  </div>
              </div>
          </section>

          {/* PRODUCT DEMO */}
          <section id="product" className="max-w-7xl mx-auto py-32 border-b border-white/5">
              <div className="text-center mb-16 reveal-up flex flex-col items-center">
                  <SectionTitle>
                      万物画布 <br />
                      <span className="font-serif italic text-gray-400 text-4xl">智能课件 OS</span>
                  </SectionTitle>
                  <p className="text-white/60 max-w-3xl mx-auto text-lg mb-8">
                      基于节点的 AIGC 教学协同平台。无需编程，教师即可创建<br className="hidden md:block"/>拥有自主智能的 "Agent" 助教和复杂的 PBL 工作流。
                  </p>
                  
                  <div className="flex flex-col md:flex-row gap-8 justify-center mb-10 text-left">
                      <div className="flex items-center gap-3">
                          <i className="ph-fill ph-check-circle text-blue-500 text-xl"></i>
                          <span className="text-white/80">可视化节点编辑 (Node-based Editor)</span>
                      </div>
                      <div className="flex items-center gap-3">
                          <i className="ph-fill ph-check-circle text-blue-500 text-xl"></i>
                          <span className="text-white/80">嵌入式 AI 角色 (Deep Role-play Agents)</span>
                      </div>
                      <div className="flex items-center gap-3">
                          <i className="ph-fill ph-check-circle text-blue-500 text-xl"></i>
                          <span className="text-white/80">全球PBL教学项目库与交易市场</span>
                      </div>
                  </div>

                  <button 
                    onClick={() => setIsDemoModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] mb-8"
                  >
                      申请试用 Demo
                  </button>
              </div>
              <WanwuCanvas />
          </section>

          {/* BUSINESS (TEAM) */}
          <section id="business" className="w-full py-32 overflow-hidden">
             <div className="max-w-7xl mx-auto text-center mb-16 reveal-up px-4">
                  <h3 className="text-3xl font-bold flex items-center justify-center gap-3 text-white mb-4">
                      <i className="ph-fill ph-users text-blue-500"></i> 
                      Global Team
                  </h3>
                  <p className="text-white/40">来自顶尖学府与科技企业的跨界创新力量</p>
              </div>

              {/* Marquee: Core Team (Left to Right) */}
              <div className="w-full overflow-hidden relative mb-16 group">
                  <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#030305] to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#030305] to-transparent z-10 pointer-events-none"></div>
                  
                  <div className="flex animate-scroll-right pause-on-hover">
                      {/* Triple duplication for seamless loop */}
                      {[...CORE_TEAM, ...CORE_TEAM, ...CORE_TEAM].map((member, i) => (
                          <TeamCard key={`core-${i}`} member={member} />
                      ))}
                  </div>
              </div>

              {/* Marquee: Research Team (Right to Left) */}
              <div className="w-full overflow-hidden relative group">
                  <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#030305] to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#030305] to-transparent z-10 pointer-events-none"></div>

                  <div className="flex animate-scroll-left pause-on-hover">
                      {/* Triple duplication for seamless loop */}
                      {[...RESEARCH_TEAM, ...RESEARCH_TEAM, ...RESEARCH_TEAM, ...RESEARCH_TEAM].map((member, i) => (
                           <TeamCard key={`research-${i}`} member={member} />
                      ))}
                  </div>
              </div>
          </section>

          {/* BLACKHOLE DEMO */}
          <section className="w-full relative z-20">
             <BlackHole />
          </section>

          {/* FOOTER */}
          <footer className="py-20 border-t border-white/10 bg-black text-center mt-20">
              <h1 className="text-[12vw] leading-none font-bold tracking-tighter text-[#1a1a1a] select-none hover:text-[#222] transition-colors">AURA</h1>
              <div className="flex justify-center gap-8 mt-12 text-white/30 text-sm">
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                  <a href="#" className="hover:text-white transition-colors">Contact Support</a>
              </div>
              <div className="flex flex-col items-center mt-8 gap-2">
                  <p className="text-white/20 text-xs">© 2025 AURA AI School. All rights reserved.</p>
                  <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer" className="text-white/20 text-xs hover:text-white/40 transition-colors">
                      粤ICP备2024246053号-1
                  </a>
              </div>
          </footer>
      </div>
    </div>
  );
};
