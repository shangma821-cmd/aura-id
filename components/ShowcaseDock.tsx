
import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

interface DockItem {
  id: number;
  title: string;
  sub: string;
  img: string;
  color: string;
  desc: string;
  tags: string[];
  modules: string[];
}

const DOCK_ITEMS: DockItem[] = [
  { 
    id: 1, 
    title: '太空议会', 
    sub: '星际法典设计', 
    img: withBase('assets/cover-space.jpg'), 
    color: 'text-blue-400',
    desc: '学生将通过学习《汉谟拉比法典》等代表性条文，探讨在太空或新星球建立社会时需要考虑的法律问题。在“星球立法大会”的情境下，利用 AI 辅助设计一套简易的星际法律，并制作展示板，提升思辨能力与世界公民意识。',
    tags: ['跨学科思政', 'AI 辅助律政', '社会模拟', '设计思维'],
    modules: ['入项：组建星际团队与选择星球', '知识准备：对话汉谟拉比与模拟法庭', '设计制作：AI 辅助生成星球法典海报', '汇报展示：召开星际立法大会']
  },
  { 
    id: 2, 
    title: '欢乐颂派对', 
    sub: 'AI 音乐共创', 
    img: withBase('assets/cover-joy.jpg'), 
    color: 'text-purple-400',
    desc: '通过感知贝多芬的“情绪地图”连接班级故事线，与“贝多芬 Agent”对话探寻创作思想，利用 AI 工具将抽象构思转化为原创音乐动机。最终，通过人机协同完成全班主题曲的迭代创作，举办一场沉浸式的“班级主题曲”首发听享会，并制作专属 NFC 唱片。',
    tags: ['AI 音乐生成', '情绪解码', '项目式学习', '创造力培养'],
    modules: ['感知：情绪解码与连接班级故事', '决策：对话贝多芬与提炼创作动机', '行动：AI 迭代创作与 NFC 唱片制作', '学习：举办主题曲首发听享派对']
  },
  { 
    id: 3, 
    title: '数字李白', 
    sub: '跨时空对话', 
    img: withBase('assets/cover-libai.jpg'), 
    color: 'text-yellow-400',
    desc: '“喝醉的大人”是谁？通过观察、判断、对话，学生将层层揭开李白的真实面纱。利用史料与双面卡探究其行为背后的渴望与困境，在戏剧扮演中为李白做出人生选择。最终，在理解“才华与脆弱共存”后，用 AI 生成角色进行跨时空对话，并创作互动微剧，完成自我认知的投射与升华。',
    tags: ['文学戏剧', 'SEL 社会情感', '批判性思维', 'AI 角色扮演'],
    modules: ['感知：从误会到初印象', '决策：双面史料与人生抉择', '行动：人机协同微剧创作', '学习：看见李白，也看见我']
  },
  { 
    id: 4, 
    title: '微笑悬案', 
    sub: '蒙娜丽莎法证', 
    img: withBase('assets/cover-mona.jpg'), 
    color: 'text-red-400',
    desc: '通过多重再现（录像、照片、AI绘画）引发对“真实”的疑问，解构《蒙娜丽莎》的光影与背景。与“哲学家 Agent”对话，思辨“形似”与“神似”，提炼创作哲学。最终，利用 AI 视频工具创作“新蒙娜丽莎”，用视觉语言证明小组对“人与画像关系”的独特理解。',
    tags: ['艺术哲学', 'AI 视频生成', '批判性思维', '跨学科探究'],
    modules: ['感知：多重再现与解构真实', '决策：人像哲学与创作心法', '行动：AI 视频重构新蒙娜丽莎', '学习：策展人分享与再现的定义']
  },
  { 
    id: 5, 
    title: '理想国', 
    sub: '生存法则模拟', 
    img: withBase('assets/cover-ideal.jpg'), 
    color: 'text-green-400',
    desc: '在这场“理想国探险营”中，学生将化身启蒙者，在 PDLA 模型的引导下，穿越“数字洞穴”。通过自我诊断、与“柏拉图 Agent”对话、辩论赛等形式，直面“信息茧房”的困境，探究算法背后的真相，最终用批判性思维和理性之光击败“洞穴幻影”，重构对真实世界的认知。',
    tags: ['哲学思辨', '数字素养', '人机协作', '批判性思维'],
    modules: ['感知：陷入“洞穴困境”与自我诊断', '决策：对话“柏拉图”与揭露真相', '行动：人机协同设计“破茧”辩论', '学习：终极辩论赛与元认知升华']
  },
  { 
    id: 6, 
    title: 'AI城市设计师', 
    sub: '未来社区共创', 
    img: withBase('assets/cover-space.jpg'), 
    color: 'text-blue-400',
    desc: '围绕真实城市问题开展项目式学习，学生以小组为单位完成调研、方案生成与优化表达，形成可展示的城市微更新提案。',
    tags: ['项目式学习', '城市议题', 'AI共创', '方案表达'],
    modules: ['感知：社区问题观察与访谈', '决策：目标定义与方案筛选', '行动：AI辅助生成设计草图', '内化：方案路演与同伴反馈']
  },
  { 
    id: 7, 
    title: '气候行动实验室', 
    sub: '数据驱动减碳挑战', 
    img: withBase('assets/cover-joy.jpg'), 
    color: 'text-purple-400',
    desc: '通过采集与分析校园能源数据，学生构建可执行的减碳方案，并借助AI完成可视化呈现与行动计划，强化科学素养与社会责任。',
    tags: ['科学探究', '数据素养', '系统思维', '行动学习'],
    modules: ['感知：校园能耗数据采集', '决策：关键问题定位与假设', '行动：AI辅助建模与可视化', '内化：复盘评估与方案迭代']
  },
  { 
    id: 8, 
    title: '数字博物馆策展', 
    sub: '文化叙事与交互体验', 
    img: withBase('assets/cover-libai.jpg'), 
    color: 'text-yellow-400',
    desc: '从主题立意到展陈脚本，学生以策展人视角完成内容组织、叙事设计与交互体验制作，产出线上可浏览的数字展。',
    tags: ['人文融合', '叙事设计', '数字创作', '团队协作'],
    modules: ['感知：主题研究与资料建档', '决策：展览叙事结构设计', '行动：AI辅助生成展项内容', '内化：观展反馈与版本升级']
  },
  { 
    id: 9, 
    title: '创业路演工坊', 
    sub: '从问题到商业原型', 
    img: withBase('assets/cover-ideal.jpg'), 
    color: 'text-green-400',
    desc: '围绕真实需求进行产品构想与快速验证，学生使用AI工具完成用户画像、价值主张与路演材料，形成可演示的最小可行方案。',
    tags: ['创新创业', '用户研究', '产品思维', '表达沟通'],
    modules: ['感知：真实痛点识别与定义', '决策：价值主张与路径选择', '行动：AI辅助制作原型与路演', '内化：答辩反馈与策略优化']
  },
];

const CourseModal: React.FC<{ item: DockItem | null; onClose: () => void }> = ({ item, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (item) {
      // Enter animation
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current, 
        { scale: 0.9, opacity: 0, y: 20 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" }
      );
    }
  }, [item]);

  if (!item) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog">
      <div 
        ref={overlayRef}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div 
        ref={modalRef}
        className="relative w-full max-w-5xl bg-[#111] rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]"
      >
        {/* Image Section */}
        <div className="w-full md:w-1/2 relative h-64 md:h-auto bg-black">
          <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#111] opacity-80"></div>
        </div>
        
        {/* Content Section */}
        <div className="w-full md:w-1/2 p-10 md:p-12 text-left flex flex-col justify-center">
           <button 
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors z-10"
            >
              <i className="ph-bold ph-x"></i>
            </button>

           <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${item.color}`}>{item.sub}</div>
           <h2 className="text-3xl font-bold text-white mb-4">{item.title}</h2>
           
           <div className="flex gap-2 mb-6 flex-wrap">
              {item.tags.map((tag, i) => (
                <span key={i} className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-white/60">
                  {tag}
                </span>
              ))}
           </div>

           <p className="text-white/70 text-sm leading-relaxed mb-8">
             {item.desc}
           </p>

           <div className="space-y-3 mb-8">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2 mb-3">Course Modules</h3>
              {item.modules.map((mod, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-white/60 group">
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${item.color.replace('text-', 'bg-')} opacity-50 group-hover:scale-125 transition-transform`}></div>
                  <span>{mod}</span>
                </div>
              ))}
           </div>

           <button className={`w-full py-3 rounded-lg font-bold text-black text-sm transition-transform active:scale-95 ${item.color === 'text-yellow-400' ? 'bg-yellow-400 hover:bg-yellow-300' : item.color === 'text-blue-400' ? 'bg-blue-400 hover:bg-blue-300' : item.color === 'text-purple-400' ? 'bg-purple-400 hover:bg-purple-300' : item.color === 'text-red-400' ? 'bg-red-400 hover:bg-red-300' : 'bg-green-400 hover:bg-green-300'}`}>
             体验课程
           </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const ShowcaseDock: React.FC = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<DockItem | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const getMotionProfile = (dockWidth: number) => {
    if (dockWidth < 520) return { maxScale: 1.35, tilt: 10, spread: 10 };
    if (dockWidth < 768) return { maxScale: 1.5, tilt: 14, spread: 12 };
    if (dockWidth < 1024) return { maxScale: 1.85, tilt: 18, spread: 15 };
    return { maxScale: 2.2, tilt: 24, spread: 18 };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dockRef.current) return;
    const dockRect = dockRef.current.getBoundingClientRect();
    const { maxScale, tilt, spread } = getMotionProfile(dockRect.width);
    const mouseX = e.clientX;
    
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dist = mouseX - centerX; // Positive: Mouse is to the right
      
      // 1) Responsive scaling profile.
      const sigma = rect.width < 170 ? 140 : 165;
      const val = dist / sigma;
      let scale = 1 + (maxScale - 1) * Math.exp(-val * val);

      // 2) Side safety: shrink boost for edge cards to keep arrows visible/usable.
      const edgeDistance = Math.min(centerX - dockRect.left, dockRect.right - centerX);
      const edgeThreshold = Math.max(rect.width * 0.9, 110);
      const edgeFactor = Math.min(1, Math.max(0.62, edgeDistance / edgeThreshold));
      scale = 1 + (scale - 1) * edgeFactor;
      scale = Math.max(1, Math.min(maxScale, scale));

      // 3) 3D tilt based on dock width.
      let rotation = -(dist / dockRect.width) * (tilt * 3);
      rotation = Math.max(-tilt, Math.min(tilt, rotation));

      // 4) Spread cards out, with responsive intensity.
      const spreadAmount = (scale - 1) * spread;
      const xShift = dist > 0 ? -spreadAmount : spreadAmount;

      // Apply Transforms
      // perspective(800px) gives a nice medium depth.
      card.style.transform = `perspective(800px) translateX(${xShift}px) rotateY(${rotation}deg) scale(${scale})`;
      
      // Z-Index & Filter
      card.style.zIndex = `${Math.round(scale * 100)}`;
      const brightness = 0.56 + (scale - 1) * 0.35;
      card.style.filter = `brightness(${brightness})`;
    });
  };

  const handleMouseLeave = () => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      card.style.transform = `perspective(800px) translateX(0) rotateY(0deg) scale(1)`;
      card.style.zIndex = '1';
      card.style.filter = `brightness(0.6)`;
    });
  };

  const updateScrollState = () => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
    setCanScrollLeft(scroller.scrollLeft > 8);
    setCanScrollRight(scroller.scrollLeft < maxScrollLeft - 8);
  };

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    updateScrollState();
    scroller.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      scroller.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const scrollDock = (direction: 'left' | 'right') => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const distance = Math.max(scroller.clientWidth * 0.6, 300);
    scroller.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="w-full mt-10 pb-20 relative z-30">
        <button
          type="button"
          onClick={() => scrollDock('left')}
          disabled={!canScrollLeft}
          aria-label="向左查看课例"
          className={`absolute left-1 md:left-2 top-1/2 -translate-y-1/2 z-[1000] w-10 h-10 md:w-12 md:h-12 rounded-full border backdrop-blur bg-black/45 transition-all ${
            canScrollLeft
              ? 'border-white/25 text-white hover:border-blue-400/70 hover:text-blue-300'
              : 'border-white/10 text-white/25 cursor-not-allowed'
          }`}
        >
          <i className="ph-bold ph-caret-left text-lg"></i>
        </button>

        <button
          type="button"
          onClick={() => scrollDock('right')}
          disabled={!canScrollRight}
          aria-label="向右查看课例"
          className={`absolute right-1 md:right-2 top-1/2 -translate-y-1/2 z-[1000] w-10 h-10 md:w-12 md:h-12 rounded-full border backdrop-blur bg-black/45 transition-all ${
            canScrollRight
              ? 'border-white/25 text-white hover:border-blue-400/70 hover:text-blue-300'
              : 'border-white/10 text-white/25 cursor-not-allowed'
          }`}
        >
          <i className="ph-bold ph-caret-right text-lg"></i>
        </button>

        <div 
            ref={scrollRef}
            className="h-[500px] overflow-x-auto overflow-y-hidden px-16 md:px-24 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
              ref={dockRef}
              className="h-full flex gap-6 items-end min-w-max py-8"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
          >
              {DOCK_ITEMS.map((item, index) => (
                  <div
                      key={item.id}
                      ref={(el) => { cardsRef.current[index] = el; }}
                      onClick={() => setSelectedCourse(item)}
                      className="w-36 h-56 sm:w-40 sm:h-60 md:w-44 md:h-[17rem] lg:w-48 lg:h-72 bg-[#151515] rounded-2xl relative border border-white/10 overflow-hidden cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)] origin-bottom transition-transform duration-100 ease-out"
                      style={{
                          transform: 'perspective(800px) rotateY(0deg) scale(1)',
                          zIndex: 1
                      }}
                  >
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent p-4 pt-12 pointer-events-none">
                          <div className={`text-base font-bold ${item.color}`}>{item.title}</div>
                          <div className="text-xs text-white/60">{item.sub}</div>
                      </div>
                      {/* Glass reflection effect */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-30 pointer-events-none mix-blend-overlay"></div>
                  </div>
              ))}
          </div>
        </div>
    </div>
    
    <CourseModal item={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </>
  );
};
