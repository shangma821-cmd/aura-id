
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

// --- Types ---
interface BlogPost {
  id: number;
  title: string;
  summary: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: React.ReactNode;
}

// --- Mock Data ---
const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'AURA 联合打造文三 AI 嘉年华获央视报道，引领新经济热潮',
    summary: '文三数字生活街区联合“光圈AI”打造的「AIGC中国行」标杆活动——「文三×光圈AI消费嘉年华」，人气爆棚掀起AI与消费融合的热潮。',
    date: 'May 12, 2025',
    category: 'Corporate',
    readTime: '5 min read',
    image: withBase('assets/ws-billboard.jpg'),
    author: { name: 'CCTV', role: 'Media', avatar: 'https://i.pravatar.cc/150?u=CCTV' },
    content: (
      <>
        <p className="lead text-xl md:text-2xl text-white/90 font-light leading-relaxed mb-8 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left">
          2025年五一假期，杭州以一场“数字与人文的双向奔赴”惊艳世界。文三数字生活街区联合“光圈AI”打造的「AIGC中国行」标杆活动——「文三×光圈AI消费嘉年华」，人气爆棚掀起AI与消费融合的热潮，成为长三角科技旅游新地标。
        </p>
        
        <div className="relative h-96 w-full rounded-xl overflow-hidden mb-8">
            <img src={withBase('assets/ws-billboard.jpg')} alt="文三 AI 嘉年华" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <p className="text-white font-bold">文三街区户外巨屏展示 AI 嘉年华主视觉</p>
            </div>
        </div>

        <div className="my-12 border-l-4 border-blue-500 pl-6 py-2 italic text-xl text-white/70">
          "作为杭州科技产业的活态编年史，文三街再度站上创新潮头，完成从“产业地标”到“未来生活原型场”的跨越式转身。"
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">未来科技体验中心启幕</h3>
        <p className="text-white/70 mb-6">
          五一假期首日杭州文三数字生活街区的“文三未来科技体验中心”正式对外开放，将近1000平方米的沉浸式空间成为市民科技探索的热门打卡地。政府领导莅临启动仪式，对西湖区数字消费经济的发展进行展望。
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
             <div className="rounded-xl overflow-hidden h-64 relative group">
                <img src={withBase('assets/ws-launch.jpg')} alt="启动仪式" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold">政府领导启动仪式</span>
                </div>
             </div>
             <div className="rounded-xl overflow-hidden h-64 relative group">
                <img src={withBase('assets/ws-forum.jpg')} alt="专家论坛" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold">AI 产研分论坛</span>
                </div>
             </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">AI黑科技市集+创始人开放麦</h3>
        <p className="text-white/70 mb-6">
          作为AI消费嘉年华的重头戏，AI创业者开放麦更是吸引了市民与投资人的眼球。活动面向全球征集200余个项目，最终筛选50名创业者登台路演，涵盖AI虚拟偶像、智能硬件等前沿领域。
        </p>

        <div className="relative h-80 w-full rounded-xl overflow-hidden mb-8">
            <img src={withBase('assets/ws-collage.jpg')} alt="项目路演集锦" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <p className="text-white font-bold">路演现场精彩纷呈，数十个创新项目同台竞技</p>
            </div>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 mb-8">
             <p className="text-white/80 mb-4">深圳创业者王奥博的“万物有灵”项目瞄准Z世代，打造全民创作虚拟偶像平台，用户可通过AI生成专属二次元形象并赋予人设。</p>
             <p className="text-white/80">另一焦点项目“知心AI”专注心理健康领域，通过情绪识别算法为青少年提供实时心理疏导，路演中分享了与杭州多所中学的试点案例，“算法干预后，学生焦虑量表数据平均下降30%”。</p>
        </div>

        <p className="text-white/70 mb-8">
          这场科技狂欢背后，是杭州“政府搭台、企业唱戏、生态共赢”的创新逻辑。正如文三×光圈消费嘉年华的主策马铭涛所言：“我们不是在展示技术，而是在创造未来生活方式的‘用户界面’。”
        </p>

        <div className="relative h-96 w-full rounded-xl overflow-hidden mb-8">
            <img src={withBase('assets/ws-group.jpg')} alt="大合影" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <p className="text-white font-bold">全民参与，共赴数字与人文的双向奔赴</p>
            </div>
        </div>

        <p className="text-white/50 text-sm mt-8">
          来源：央视网 | 2025-05-12
        </p>
      </>
    )
  },
  {
    id: 2,
    title: '万物画布 MVP 版本即将上线：重塑 AI 时代教学创作流',
    summary: '首个基于节点的 AIGC 教学协同平台，集成可视化编辑、AI 智能创作与全流程教学管理，赋能教师成为“课程工程师”。',
    date: 'Aug 20, 2025',
    category: 'Product',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    author: { name: 'Product Team', role: 'AURA', avatar: 'https://i.pravatar.cc/150?u=Product' },
    content: (
      <>
        <p className="text-lg text-white/80 mb-8">
          我们激动地宣布，AURA AI 核心产品“万物画布” MVP 版本即将上线。这是一个基于节点的 AI 驱动教育课件平台，旨在帮助教师和学生打破传统线性 PPT 的束缚，通过人工智能共同创造、分享和使用教育资源。
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h4 className="text-blue-400 font-bold mb-2 text-lg">可视化节点编辑 (Canvas Mode)</h4>
                <p className="text-sm text-white/60">采用类似 Comfy UI 的可视化结构，支持节点创建、连接与吸附。无论是文字、对话、视频还是互动组件，都能像积木一样自由组合，构建复杂的 PBL 逻辑流。</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h4 className="text-purple-400 font-bold mb-2 text-lg">AI 创作模式 (AI Creation)</h4>
                <p className="text-sm text-white/60">深度集成的 AI 助手。支持通过自然语言生成氛围、图片、音乐、视频，甚至是完整的互动角色和对话脚本，并直接应用到画布节点中。</p>
            </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">核心亮点</h3>
        <ul className="list-disc list-inside text-white/70 mb-8 space-y-2">
            <li><strong>主动式 AI 引导</strong>：首页与编辑器内置智能 Agent，即使用户未输入指令，也会主动展示功能亮点或提供创作建议。</li>
            <li><strong>沉浸式角色创作</strong>：自定义交互角色，包含立绘、语音及专属知识库，让课件拥有“生命”。</li>
            <li><strong>全流程教学闭环</strong>：
                <ul className="list-none pl-6 mt-2 space-y-1 text-sm text-white/50">
                    <li>• <strong>教师端</strong>：集成班级管理与数据中心，可视化追踪学生互动数据与课件收益。</li>
                    <li>• <strong>学生端</strong>：个人中心管理课程与作品，支持成就系统与学习进度可视化。</li>
                </ul>
            </li>
        </ul>

        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-6 rounded-xl border border-white/10">
            <h4 className="text-white font-bold mb-2">MVP 版本兼容性</h4>
            <p className="text-sm text-white/60">全面支持 Web 端与移动端访问。无论是在电脑上进行深度创作，还是在平板/手机上进行预览与互动，都能获得流畅体验。</p>
        </div>
      </>
    )
  },
  {
    id: 3,
    title: '项目入选 2025 年世界人工智能大会 WAIC FUTURE TECH',
    summary: '作为教育科技领域的创新代表，AURA AI 亮相上海，向全球展示“万物画布”与 AI 教育新范式。',
    date: 'July 06, 2025',
    category: 'Awards',
    readTime: '2 min read',
    image: withBase('assets/waic-team.jpg'),
    author: { name: 'Editorial Team', role: 'AURA', avatar: 'https://i.pravatar.cc/150?u=AURA' },
    content: (
      <>
        <p className="text-lg text-white/80 mb-8">
          2025 年 7 月，世界人工智能大会（WAIC）在上海盛大开幕。AURA AI 凭借“万物画布”智能教学系统，成功入选 WAIC FUTURE TECH 未来的星项目。
        </p>
        <div className="relative h-96 w-full rounded-xl overflow-hidden mb-8">
            <img src={withBase('assets/waic-team.jpg')} alt="AURA Team at WAIC" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <p className="text-white font-bold">AURA 团队在 WAIC 现场展示万物有灵 AI 创作教育工具</p>
            </div>
        </div>
        <p className="text-white/70 mb-8">
          作为全球最高级别的人工智能会议之一，WAIC 汇聚了全球顶尖的科技企业与学术力量。AURA AI 在现场展示了下一代 AI Native 课程创作流程，获得了与会专家与观众的高度关注。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
             <div className="rounded-xl overflow-hidden h-64 relative group">
                <img src={withBase('assets/waic-crowd.jpg')} alt="WAIC Crowd" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold">现场观众踊跃体验</span>
                </div>
             </div>
             <div className="rounded-xl overflow-hidden h-64 relative group">
                <img src={withBase('assets/waic-stage.jpg')} alt="WAIC Stage" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold">主论坛演讲现场</span>
                </div>
             </div>
        </div>
        <p className="text-white/70">
          “我们很荣幸能在这个全球舞台上展示中国教育科技的创新力量。” AURA AI 创始人马铭涛表示，“WAIC 是一个极佳的窗口，让我们看到了 AI 赋能教育的无限可能。”
        </p>
      </>
    )
  },
  {
    id: 4,
    title: 'AURA 课程体系与产品入选第三十届全球華人計算機教育應用大會（GCCCE 2026）',
    summary: 'AURA 团队论文获 GCCCE 2026 接收，将于香港中文大学进行成果展示；大会主题聚焦 AI 时代教育的“可用、为界与可能”。',
    date: 'Mar 25, 2026',
    category: 'Awards',
    readTime: '3 min read',
    image: withBase('assets/gccce2026-banner.png'),
    author: { name: 'Research Team', role: 'AURA', avatar: 'https://i.pravatar.cc/150?u=GCCCE2026' },
    content: (
      <>
        <p className="text-lg text-white/80 mb-8">
          我们非常高兴地宣布，AURA 的课程体系与产品研究成果成功入选第三十届全球華人計算機教育應用大會（GCCCE 2026）。这意味着我们的教育模型与产品实践，获得了国际学术共同体的积极认可。
        </p>

        <div className="relative h-80 w-full rounded-xl overflow-hidden mb-8">
          <img src={withBase('assets/gccce2026-artboard.png')} alt="GCCCE 2026 官方视觉" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
            <p className="text-white font-bold">GCCCE 2026 官方主视觉（来源：大会官网）</p>
          </div>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 mb-8">
          <h4 className="text-white font-bold mb-4">会议信息（官网）</h4>
          <p className="text-white/70 mb-2">会议时间：2026 年 5 月 30 日至 6 月 3 日</p>
          <p className="text-white/70 mb-2">会议地点：香港中文大学</p>
          <p className="text-white/70 mb-2">大会定位：全球华人计算机教育应用领域年度国际学术会议</p>
          <p className="text-white/70">议程内容：主旨演讲、论文报告、工作坊、论坛、博士生论坛、中小学教师论坛</p>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">论文与成果概览</h3>
        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-6 rounded-xl border border-white/10 mb-8">
          <p className="text-white/80 mb-2">论文编号：95</p>
          <p className="text-white/80 mb-2">论文标题：PDAI：AI 支持的 iSTEAM-PBL 概念模型与智慧教育平台搭建</p>
          <p className="text-white/80 mb-2">分会场：C8 STEM 与创客教育（STEM and Maker Education）</p>
          <p className="text-white/80">大会主题：AI 时代的教育：何以可用、何以为界、何以可能</p>
        </div>

        <div className="relative h-44 w-full rounded-xl overflow-hidden mb-8 bg-white p-5">
          <img src={withBase('assets/gccce2026-zhuban.png')} alt="GCCCE 2026 主办单位" className="w-full h-full object-contain" />
        </div>

        <p className="text-white/70 mb-8">
          本次入选不仅是对 AURA 团队在“课程模型 + 产品平台 + 教学落地”一体化探索的肯定，也将进一步推动我们在 AI 教育场景中的实践验证与生态合作。未来，我们将持续完善课程体系、产品能力与研究输出，为学校与教师提供更可落地的智能教育解决方案。
        </p>

        <p className="text-white/50 text-sm mt-8">
          来源：GCCCE 2026 官网（https://clst.fed.cuhk.edu.hk/gccce2026/zh/）
        </p>
      </>
    )
  }
];

// --- Styles & Animation ---
const noiseTexture = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E";

const CATEGORY_COLORS: Record<string, string> = {
  Corporate: 'bg-blue-500 text-white',
  Product: 'bg-purple-500 text-white',
  Awards: 'bg-yellow-500 text-black'
};

interface NewsPageProps {
  onBack: () => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onBack }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entry Animation
    const ctx = gsap.context(() => {
      if (!selectedPost) {
        gsap.fromTo(".news-card", 
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
        );
        gsap.fromTo(".news-header",
          { y: -50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );
      } else {
        gsap.fromTo(detailRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 }
        );
        gsap.fromTo(".article-content",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [selectedPost]);

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-[#050505] text-white relative overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-20 mix-blend-overlay" style={{ backgroundImage: `url("${noiseTexture}")` }}></div>
      
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-blue-900/10 rounded-full blur-[150px] animate-[pulse_10s_infinite]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-purple-900/10 rounded-full blur-[150px] animate-[pulse_8s_infinite_reverse]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 flex justify-between items-center mix-blend-difference">
        <div className="flex items-center gap-2 cursor-pointer" onClick={selectedPost ? () => setSelectedPost(null) : onBack}>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                <i className="ph-bold ph-arrow-left"></i>
            </div>
            <span className="font-bold tracking-widest text-xs uppercase hidden md:block">{selectedPost ? 'Back to News' : 'Back to Home'}</span>
        </div>
        <div className="text-xl font-bold tracking-tighter">AURA NEWS</div>
        <div className="w-8"></div> {/* Spacer */}
      </nav>

      {selectedPost ? (
        // --- Detail View ---
        <div ref={detailRef} className="relative z-10 pb-20">
            {/* Hero Image */}
            <div className="relative w-full h-[70vh] overflow-hidden">
                <img 
                    src={selectedPost.image} 
                    alt={selectedPost.title} 
                    className="w-full h-full object-cover"
                    data-speed="0.5" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050505]"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-20 max-w-7xl mx-auto">
                    <div className="flex items-center gap-4 mb-6">
                        <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${CATEGORY_COLORS[selectedPost.category]}`}>
                            {selectedPost.category}
                        </span>
                        <span className="text-white/60 text-sm font-mono">{selectedPost.date}</span>
                        <span className="text-white/40 text-sm font-mono hidden md:inline-block">• {selectedPost.readTime}</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight max-w-5xl mb-8">
                        {selectedPost.title}
                    </h1>
                    <div className="flex items-center gap-4">
                        <img src={selectedPost.author.avatar} alt={selectedPost.author.name} className="w-10 h-10 rounded-full border border-white/20" />
                        <div>
                            <div className="text-sm font-bold text-white">{selectedPost.author.name}</div>
                            <div className="text-xs text-white/50 uppercase tracking-wider">{selectedPost.author.role}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Body */}
            <div className="article-content max-w-3xl mx-auto px-6 md:px-0 mt-12">
                <div className="prose prose-lg prose-invert prose-headings:font-bold prose-p:text-white/70 prose-p:leading-8 prose-a:text-blue-400 hover:prose-a:text-blue-300 transition-colors">
                    {selectedPost.content}
                </div>
                
                {/* Footer Navigation */}
                <div className="mt-20 pt-10 border-t border-white/10 flex justify-between items-center">
                    <button onClick={() => setSelectedPost(null)} className="text-white/50 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
                        <i className="ph-bold ph-arrow-left group-hover:-translate-x-1 transition-transform"></i> Back to Insights
                    </button>
                    <div className="flex gap-4">
                        <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                            <i className="ph-bold ph-share-network"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
      ) : (
        // --- List View ---
        <div ref={listRef} className="relative z-10 pt-32 px-6 md:px-12 pb-20 max-w-[1600px] mx-auto">
            {/* Header */}
            <div className="news-header mb-20 relative">
                <h1 className="text-[15vw] leading-[0.8] font-bold tracking-tighter text-white/5 select-none absolute -top-10 left-0 pointer-events-none">
                    INSIGHTS
                </h1>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-8">
                    <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                        Latest <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Updates</span>
                    </h2>
                    <div className="flex gap-2 text-sm font-medium">
                        {['All', 'Corporate', 'Product', 'Awards'].map((filter, i) => (
                            <button key={filter} className={`px-4 py-2 rounded-full border transition-all ${i === 0 ? 'bg-white text-black border-white' : 'border-white/20 text-white/50 hover:text-white hover:border-white/50'}`}>
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
                {/* Featured Post (Span 8) */}
                <div 
                    onClick={() => setSelectedPost(BLOG_POSTS[0])}
                    className="news-card lg:col-span-8 group cursor-pointer relative aspect-[16/9] rounded-3xl overflow-hidden bg-[#111] border border-white/10"
                >
                    <div className="absolute inset-0 z-0">
                        <img 
                            src={BLOG_POSTS[0].image} 
                            alt={BLOG_POSTS[0].title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-40" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${CATEGORY_COLORS[BLOG_POSTS[0].category]}`}>
                                {BLOG_POSTS[0].category}
                            </span>
                            <span className="text-white/60 text-xs font-mono">{BLOG_POSTS[0].date}</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight group-hover:text-blue-400 transition-colors">
                            {BLOG_POSTS[0].title}
                        </h3>
                        <p className="text-white/70 text-lg line-clamp-2 max-w-2xl group-hover:text-white transition-colors">
                            {BLOG_POSTS[0].summary}
                        </p>
                    </div>
                </div>

                {/* Side Post (Span 4) */}
                <div 
                    onClick={() => setSelectedPost(BLOG_POSTS[1])}
                    className="news-card lg:col-span-4 group cursor-pointer flex flex-col gap-4"
                >
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 relative">
                        <img 
                            src={BLOG_POSTS[1].image} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-2">
                        <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-3">
                            <span className="text-purple-400 text-xs font-bold uppercase tracking-widest">{BLOG_POSTS[1].category}</span>
                            <span className="text-white/40 text-xs font-mono">{BLOG_POSTS[1].date}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-purple-400 transition-colors">
                            {BLOG_POSTS[1].title}
                        </h3>
                        <p className="text-white/50 text-sm line-clamp-3">
                            {BLOG_POSTS[1].summary}
                        </p>
                    </div>
                </div>

                {/* Bottom Post (Span 4) */}
                <div 
                    onClick={() => setSelectedPost(BLOG_POSTS[2])}
                    className="news-card lg:col-span-4 group cursor-pointer flex flex-col gap-4"
                >
                     <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 relative">
                        <img 
                            src={BLOG_POSTS[2].image} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                    </div>
                    <div className="p-2">
                        <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-3">
                            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">{BLOG_POSTS[2].category}</span>
                            <span className="text-white/40 text-xs font-mono">{BLOG_POSTS[2].date}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-yellow-400 transition-colors">
                            {BLOG_POSTS[2].title}
                        </h3>
                        <p className="text-white/50 text-sm line-clamp-3">
                            {BLOG_POSTS[2].summary}
                        </p>
                    </div>
                </div>

                {/* Newly Added Post (Span 4) */}
                <div className="news-card lg:col-span-4 bg-white/5 rounded-3xl p-8 flex flex-col justify-center items-center text-center border border-white/10 group cursor-pointer hover:bg-white/10 transition-colors">
                    <div
                        onClick={() => setSelectedPost(BLOG_POSTS[3])}
                        className="w-full h-full cursor-pointer"
                    >
                        <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-3">
                            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">{BLOG_POSTS[3].category}</span>
                            <span className="text-white/40 text-xs font-mono">{BLOG_POSTS[3].date}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-yellow-400 transition-colors text-left">
                            {BLOG_POSTS[3].title}
                        </h3>
                        <p className="text-white/50 text-sm text-left line-clamp-4">
                            {BLOG_POSTS[3].summary}
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider">
                            <i className="ph-bold ph-arrow-right"></i>
                            阅读详情
                        </div>
                    </div>
                </div>
                 
                 {/* Newsletter Signup (Span 4) */}
                 <div className="news-card lg:col-span-4 bg-gradient-to-br from-blue-900/40 to-purple-900/40 rounded-3xl p-8 flex flex-col justify-between border border-white/10 relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold text-white mb-2">Subscribe</h3>
                        <p className="text-white/60 text-sm mb-6">Get the latest updates directly to your inbox.</p>
                        <div className="flex gap-2">
                            <input type="email" placeholder="Email address" className="bg-black/30 border border-white/20 rounded-lg px-4 py-2 text-sm text-white w-full focus:outline-none focus:border-white/50" />
                            <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-400 transition-colors">Join</button>
                        </div>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/30 rounded-full blur-2xl"></div>
                </div>

            </div>
        </div>
      )}
    </div>
  );
};
