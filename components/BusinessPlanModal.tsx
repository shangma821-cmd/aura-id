import React, { useEffect, useRef, useState } from 'react';

interface BusinessPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSlide?: number;
}

type IdentityKey = 'school' | 'teacher';

interface SceneCase {
  tab: string;
  title: string;
  desc: string;
  tags: string[];
  img: string;
}

const SCHOOL_ADVANTAGES = [
  {
    icon: 'ph-bold ph-rocket-launch',
    iconColor: 'text-blue-300',
    ringColor: 'border-blue-400/50',
    title: '全案解决方案',
    desc: '提供从课程资源、教学平台到师资培训的一站式服务，助力学校快速落地 AI 教育。',
  },
  {
    icon: 'ph-bold ph-chart-bar',
    iconColor: 'text-cyan-300',
    ringColor: 'border-cyan-400/50',
    title: '数字化教学管理',
    desc: '全维度采集学习数据，生成可视化报表，辅助管理者进行精准教学决策。',
  },
  {
    icon: 'ph-bold ph-buildings',
    iconColor: 'text-indigo-300',
    ringColor: 'border-indigo-400/50',
    title: '特色学科建设',
    desc: '结合学校特色定制校本课程，打造区域领先的 AI+ 示范学科与实验室。',
  },
  {
    icon: 'ph-bold ph-desktop',
    iconColor: 'text-sky-300',
    ringColor: 'border-sky-400/50',
    title: '虚拟仿真教学',
    desc: '低成本构建高沉浸感的虚拟仿真实训环境，解决传统实训高风险、高投入痛点。',
  },
];

const TEACHER_ADVANTAGES = [
  {
    icon: 'ph-bold ph-lightning',
    iconColor: 'text-blue-300',
    ringColor: 'border-blue-400/50',
    title: 'AI 备课神器',
    desc: '基于 AURA 引擎一键生成互动课件，海量模版开箱即用，释放教学创造力。',
  },
  {
    icon: 'ph-bold ph-bookmark-simple',
    iconColor: 'text-cyan-300',
    ringColor: 'border-cyan-400/50',
    title: '个人品牌打造',
    desc: '提供 AURA 官方认证证书，全渠道流量扶持，助你打造 AI 教育领域的个人 IP。',
  },
  {
    icon: 'ph-bold ph-wallet',
    iconColor: 'text-indigo-300',
    ringColor: 'border-indigo-400/50',
    title: '内容变现渠道',
    desc: '优质课程一键上架官方商城，灵活定价，享受高额分成收益，让知识更有价值。',
  },
  {
    icon: 'ph-bold ph-share-network',
    iconColor: 'text-sky-300',
    ringColor: 'border-sky-400/50',
    title: '全球教育社区',
    desc: '加入顶尖教育者社群，与全球名校教师深度交流，获取一手行业资讯与内测资格。',
  },
  {
    icon: 'ph-bold ph-shield-check',
    iconColor: 'text-violet-300',
    ringColor: 'border-violet-400/50',
    title: '知识产权保护',
    desc: '智能课件依托云端引擎运行，无法像 PPT 或视频那样被轻易复制传播，从技术底层彻底解决盗版难题，捍卫原创价值。',
  },
];

const COOP_MODES = [
  { title: '课程共建', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80' },
  { title: '师资培训', img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80' },
  { title: '赛事指导', img: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=900&q=80' },
  { title: '课题研究', img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=80' },
  { title: '商业变现', img: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=900&q=80' },
];

const SCENE_CASES: SceneCase[] = [
  {
    tab: 'K12基础教育',
    title: 'AI 赋能中小学课堂',
    desc: '利用 AURA 引擎将抽象知识转化为互动游戏，提升学生学习兴趣与参与度。适合信息科技、科学、综合实践等学科。',
    tags: ['#趣味编程', '#跨学科融合', '#PBL项目式学习'],
    img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80',
  },
  {
    tab: '高等教育',
    title: 'AI 驱动高校课程创新',
    desc: '支持高校开展 AI+ 专业课程建设，贯通课程研发、项目式教学与过程评估，提升课堂质量与创新人才培养效率。',
    tags: ['#课程创新', '#项目实践', '#教学评估'],
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80',
  },
  {
    tab: '职业教育',
    title: 'AI 赋能产教融合实训',
    desc: '通过虚拟仿真与任务驱动训练，帮助职业院校快速构建面向产业场景的课程与实训体系，提高岗位匹配度。',
    tags: ['#产教融合', '#技能训练', '#岗位胜任力'],
    img: 'https://images.unsplash.com/photo-1581091215367-59ab6dcef5f4?w=1200&q=80',
  },
  {
    tab: 'STEAM教育',
    title: 'AI 激活 STEAM 项目学习',
    desc: '围绕真实问题组织跨学科学习，通过 AI 工具串联探究、设计、制作与展示，强化学生创造力与系统思维。',
    tags: ['#STEAM', '#跨学科项目', '#创造力培养'],
    img: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=1200&q=80',
  },
];

interface JoinFormData {
  name: string;
  phone: string;
  email: string;
  organization: string;
  identity: string;
  city: string;
  intent: string;
}

const defaultJoinForm: JoinFormData = {
  name: '',
  phone: '',
  email: '',
  organization: '',
  identity: '学校/机构管理者',
  city: '',
  intent: '',
};

export const BusinessPlanModal: React.FC<BusinessPlanModalProps> = ({ isOpen, onClose }) => {
  const advantagesRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const [activeIdentity, setActiveIdentity] = useState<IdentityKey>('school');
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeMode, setActiveMode] = useState(COOP_MODES[0].title);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const [actionSource, setActionSource] = useState('加入我们');
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinForm, setJoinForm] = useState<JoinFormData>(defaultJoinForm);

  const activeScene = SCENE_CASES[activeSceneIndex];
  const isTeacherView = activeIdentity === 'teacher';
  const activeAdvantages = isTeacherView ? TEACHER_ADVANTAGES : SCHOOL_ADVANTAGES;
  const advantagesSubtitle = isTeacherView ? '赋能个体创作者，释放教育无限潜能' : '赋能院校数字化转型，打造未来教育标杆';

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (showJoinModal) {
        setShowJoinModal(false);
        return;
      }
      onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, showJoinModal]);

  useEffect(() => {
    if (!isOpen) return;
    setActiveIdentity('school');
    setActiveSceneIndex(0);
    setActiveMode(COOP_MODES[0].title);
    setShowContactPanel(false);
    setActionSource('加入我们');
    setShowJoinModal(false);
    setJoinForm(defaultJoinForm);
  }, [isOpen]);

  const updateJoinField = (field: keyof JoinFormData, value: string) => {
    setJoinForm((prev) => ({ ...prev, [field]: value }));
  };

  const fieldLabelClass = 'block text-[15px] md:text-[16px] font-semibold text-slate-100 mb-2';
  const fieldIconClass = 'ph-bold absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg';
  const fieldInputClass =
    'w-full h-12 rounded-xl border border-white/15 bg-[#0a1225]/80 pl-11 pr-3 text-[16px] text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-300/70 focus:ring-2 focus:ring-blue-400/25 transition-all';
  const fieldInputNoIconClass =
    'w-full h-12 rounded-xl border border-white/15 bg-[#0a1225]/80 px-3 text-[16px] text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-300/70 focus:ring-2 focus:ring-blue-400/25 transition-all';
  const fieldTextareaClass =
    'w-full rounded-xl border border-white/15 bg-[#0a1225]/80 px-3 py-3 text-[16px] text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-300/70 focus:ring-2 focus:ring-blue-400/25 resize-y transition-all';

  const openContactPanel = (source: string) => {
    setActionSource(source);
    setShowContactPanel(true);
    setTimeout(() => {
      contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleIdentityClick = (identity: IdentityKey) => {
    setActiveIdentity(identity);
    if (identity === 'teacher') {
      setShowContactPanel(false);
    }
    if (identity === 'teacher') {
      setTimeout(() => {
        advantagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] bg-[#01040e]/85 backdrop-blur-md p-3 md:p-7 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full max-w-[930px] max-h-[86vh] md:max-h-[74vh] mx-auto rounded-[30px] overflow-hidden border border-white/15 shadow-[0_40px_140px_rgba(0,0,0,0.72)] bg-gradient-to-b from-[#081224] via-[#060d1c] to-[#030712]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pointer-events-none absolute -top-24 right-[-120px] h-[340px] w-[340px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-[-80px] h-[260px] w-[260px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative h-full flex flex-col">
          <header className="h-16 md:h-20 px-6 md:px-10 flex items-center justify-between border-b border-white/10 bg-[#070f20]/75 backdrop-blur-xl">
            <div>
              <div className="text-[10px] md:text-xs tracking-[0.24em] uppercase text-blue-300/70">Partner Hub</div>
              <div className="font-bold text-base md:text-lg text-white">合作者关系</div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-blue-300/60 hover:bg-white/10 transition-all"
              aria-label="关闭"
            >
              <i className="ph-bold ph-x text-xl" />
            </button>
          </header>

          <main className="flex-1 overflow-y-auto">
            <section className="px-6 md:px-9 pt-8 md:pt-10 pb-10 md:pb-12">
              <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold rounded-full px-3 py-1 bg-blue-500/12 text-blue-200 border border-blue-300/35">
                    <i className="ph-bold ph-sparkle text-sm" />
                    智教无限 · 大有可为
                  </div>
                  <h2 className="mt-5 text-[30px] md:text-[42px] leading-[1.05] font-black text-white tracking-tight">AURA EDU</h2>
                  <h3 className="mt-2 text-[32px] md:text-[46px] leading-[1.02] font-black bg-clip-text text-transparent bg-gradient-to-r from-[#7ca8ff] via-[#64d8ff] to-[#8fb4ff]">
                    未来教研合伙人计划
                  </h3>
                  <p className="mt-5 text-[14px] md:text-[16px] leading-[1.75] text-slate-300 max-w-[640px]">
                    内容变现，共建 AI 教育生态。无论你是名校教师、
                    <br className="hidden md:block" />
                    教研员还是独立知识工作者，我们都希望与您共创探索。
                  </p>
                  <button
                    onClick={() => setShowJoinModal(true)}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-blue-300/40 bg-gradient-to-r from-[#3566ff] via-[#4f58f6] to-[#2ea8ff] text-white text-[16px] md:text-[18px] font-bold shadow-[0_14px_36px_rgba(52,108,255,0.45)] hover:brightness-110 transition-all"
                  >
                    加入我们
                    <i className="ph-bold ph-arrow-right text-lg" />
                  </button>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative h-[220px] md:h-[290px] rounded-[28px] border border-white/15 bg-gradient-to-br from-[#0b1731] via-[#070f22] to-[#030711] overflow-hidden shadow-[0_30px_80px_rgba(2,10,30,0.55)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(70,144,255,0.3),transparent_45%),radial-gradient(circle_at_20%_70%,rgba(50,195,255,0.25),transparent_42%)]" />
                    <div className="absolute top-7 left-8 right-8 h-px bg-gradient-to-r from-transparent via-blue-300/45 to-transparent" />
                    <div className="absolute top-[45%] left-[18%] w-[58%] h-px bg-gradient-to-r from-blue-300/50 to-cyan-300/20" />
                    <div className="absolute top-[62%] left-[38%] w-[44%] h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-blue-300/15" />
                    <div className="absolute top-[31%] left-[24%] w-px h-[44%] bg-gradient-to-b from-blue-300/40 to-transparent" />

                    <div className="absolute top-[24%] left-[20%] w-11 h-11 rounded-full bg-blue-500/20 border border-blue-300/50 flex items-center justify-center text-blue-200 shadow-[0_0_20px_rgba(59,130,246,0.45)]">
                      <i className="ph-bold ph-users text-lg" />
                    </div>
                    <div className="absolute top-[52%] right-[18%] w-11 h-11 rounded-full bg-cyan-500/20 border border-cyan-300/50 flex items-center justify-center text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                      <i className="ph-bold ph-globe text-lg" />
                    </div>
                    <div className="absolute top-[36%] left-[46%] w-[84px] h-[84px] rounded-[20px] bg-[#0d1a35]/90 border border-blue-200/40 shadow-[0_0_30px_rgba(75,134,255,0.45)] flex items-center justify-center">
                      <i className="ph-bold ph-sparkle text-[34px] text-blue-200" />
                    </div>

                    <div className="absolute top-10 right-8 w-[42%] rounded-2xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur-md">
                      <div className="text-[10px] uppercase tracking-[0.16em] text-blue-200/70">Network</div>
                      <div className="mt-2 h-2.5 rounded-full bg-gradient-to-r from-blue-400/65 to-cyan-300/55" />
                      <div className="mt-2 h-2.5 w-4/5 rounded-full bg-white/15" />
                    </div>
                    <div className="absolute bottom-8 left-6 w-[46%] rounded-2xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur-md">
                      <div className="text-[10px] uppercase tracking-[0.16em] text-cyan-200/70">Co-Creation</div>
                      <div className="mt-2 h-2.5 rounded-full bg-gradient-to-r from-cyan-300/60 to-blue-300/50" />
                      <div className="mt-2 h-2.5 w-3/4 rounded-full bg-white/15" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="border-y border-white/10 bg-white/[0.02]">
              <div className="max-w-[1120px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2">
                <button
                  onClick={() => handleIdentityClick('school')}
                  className={`text-center py-7 md:py-8 px-6 border-r-0 md:border-r border-white/10 relative transition-all duration-300 ${
                    activeIdentity === 'school'
                      ? 'bg-gradient-to-b from-blue-500/20 to-blue-500/5 shadow-[inset_0_0_0_1px_rgba(147,197,253,0.35)]'
                      : 'bg-white/[0.02] hover:bg-white/[0.06]'
                  }`}
                >
                  <h4 className={`text-[22px] md:text-[28px] font-black ${activeIdentity === 'school' ? 'text-blue-100' : 'text-white/80'}`}>
                    我是学校/机构
                  </h4>
                  <p className="mt-2 text-[13px] md:text-[15px] text-slate-300">寻求 AI 课程解决方案、师资培训与实验室建设...</p>
                  {activeIdentity === 'school' && <div className="absolute left-0 right-0 bottom-0 h-[3px] bg-gradient-to-r from-blue-300/10 via-blue-300 to-blue-300/10" />}
                </button>
                <button
                  onClick={() => handleIdentityClick('teacher')}
                  className={`text-center py-7 md:py-8 px-6 relative transition-all duration-300 ${
                    activeIdentity === 'teacher'
                      ? 'bg-gradient-to-b from-blue-500/20 to-blue-500/5 shadow-[inset_0_0_0_1px_rgba(147,197,253,0.35)]'
                      : 'bg-white/[0.02] hover:bg-white/[0.06]'
                  }`}
                >
                  <h4 className={`text-[22px] md:text-[28px] font-black ${activeIdentity === 'teacher' ? 'text-blue-100' : 'text-white/80'}`}>
                    我是教研/老师
                  </h4>
                  <p className="mt-2 text-[13px] md:text-[15px] text-slate-300">我是课程设计者、讲师、教育内容创作者...</p>
                  {activeIdentity === 'teacher' && <div className="absolute left-0 right-0 bottom-0 h-[3px] bg-gradient-to-r from-blue-300/10 via-blue-300 to-blue-300/10" />}
                </button>
              </div>
            </section>

            <section ref={advantagesRef} className="max-w-[1120px] mx-auto px-6 md:px-8 py-10 md:py-12">
              <div className="text-center">
                <h3 className="text-[24px] md:text-[32px] font-black text-white">AURA 的优势</h3>
                <div className="mx-auto mt-3 h-[3px] w-[146px] bg-gradient-to-r from-blue-300/20 via-blue-300 to-cyan-300/20" />
                <p className="mt-5 text-[14px] md:text-[16px] text-slate-300">{advantagesSubtitle}</p>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 ${isTeacherView ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-4 md:gap-5 mt-8`}>
                {activeAdvantages.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md min-h-[190px] shadow-[0_14px_38px_rgba(1,8,24,0.35)] hover:-translate-y-1 transition-transform">
                    <div className={`w-12 h-12 rounded-xl border ${item.ringColor} bg-[#0d1832]/85 flex items-center justify-center`}>
                      <i className={`${item.icon} text-2xl ${item.iconColor}`} />
                    </div>
                    <h4 className="mt-4 text-[16px] md:text-[17px] whitespace-nowrap leading-tight font-black text-white">{item.title}</h4>
                    <p className="mt-2 text-[12px] md:text-[13px] leading-[1.7] text-slate-300">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="max-w-[1120px] mx-auto px-6 md:px-8 py-10 md:py-11">
                <div className="text-center">
                  <h3 className="text-[28px] md:text-[36px] font-black text-white">合作方式</h3>
                  <p className="mt-2 text-[14px] md:text-[16px] text-slate-300">多元化合作模式，共创教育价值</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-6">
                  {COOP_MODES.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => {
                        setActiveMode(item.title);
                        openContactPanel(item.title);
                      }}
                      className={`relative h-[170px] md:h-[220px] rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 ${
                        activeMode === item.title
                          ? 'border-blue-300/75 shadow-[0_16px_36px_rgba(50,110,255,0.42)]'
                          : 'border-white/15 shadow-[0_10px_30px_rgba(1,8,24,0.3)]'
                      }`}
                    >
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020612]/95 via-[#020612]/25 to-transparent" />
                      <h4 className="absolute left-3 bottom-3 text-[16px] md:text-[22px] leading-none font-black text-white drop-shadow-lg">{item.title}</h4>
                    </button>
                  ))}
                </div>
            </section>

            <section className="max-w-[1120px] mx-auto px-6 md:px-8 pt-8 pb-12 md:pb-14">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
                  <div>
                    <h3 className="text-[28px] md:text-[36px] font-black text-white leading-none">应用场景</h3>
                    <p className="mt-2 text-[14px] md:text-[16px] text-slate-300">覆盖全学段的 AI 教育解决方案</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {SCENE_CASES.map((scene, idx) => (
                      <button
                        key={scene.tab}
                        onClick={() => setActiveSceneIndex(idx)}
                        className={`text-[13px] md:text-[15px] px-3 md:px-4 py-2 rounded-full border transition-all ${
                          idx === activeSceneIndex
                            ? 'text-blue-100 bg-blue-500/20 border-blue-300/60 shadow-[0_0_18px_rgba(59,130,246,0.35)]'
                            : 'text-slate-300 border-white/15 bg-white/[0.03] hover:bg-white/[0.08]'
                        }`}
                      >
                        {scene.tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-white/10 mt-4" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 items-center">
                  <div>
                    <div className="text-[13px] tracking-[0.2em] uppercase font-bold text-blue-300">Case Study</div>
                    <h4 className="mt-2 text-[26px] md:text-[34px] leading-tight font-black text-white">{activeScene.title}</h4>
                    <p className="mt-3 text-[14px] md:text-[16px] leading-[1.75] text-slate-300">{activeScene.desc}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeScene.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full text-[12px] md:text-[13px] border border-blue-300/40 bg-blue-500/10 text-blue-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setShowJoinModal(true)}
                      className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-blue-300/45 bg-gradient-to-r from-[#3566ff] to-[#31a5ff] text-white text-[14px] md:text-[17px] font-bold shadow-[0_12px_32px_rgba(53,102,255,0.4)] hover:brightness-110 transition-all"
                    >
                      立即合作
                      <i className="ph-bold ph-arrow-right text-base md:text-lg" />
                    </button>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/15 shadow-[0_16px_44px_rgba(1,8,24,0.45)]">
                    <img src={activeScene.img} alt={activeScene.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030917]/55 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#0a1531]/70 backdrop-blur-md border border-blue-200/45 flex items-center justify-center shadow-[0_0_30px_rgba(57,127,255,0.3)]">
                        <i className="ph-fill ph-play text-blue-100 text-xl md:text-2xl ml-0.5" />
                      </div>
                    </div>
                  </div>
                </div>
            </section>

            {showContactPanel && (
              <section ref={contactRef} className="max-w-[1120px] mx-auto px-6 md:px-8 pb-14 md:pb-16">
                <div className="rounded-3xl border border-blue-300/35 bg-gradient-to-br from-[#08152f]/95 via-[#071325]/95 to-[#040b17]/95 p-6 md:p-8 shadow-[0_20px_55px_rgba(2,10,30,0.45)]">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <h4 className="text-2xl md:text-3xl font-black text-white">合作意向内容已更新</h4>
                      <p className="mt-2 text-slate-300">
                        触发来源：{actionSource} ｜ 当前身份：{activeIdentity === 'school' ? '学校/机构' : '教研/老师'} ｜ 场景：{activeScene.tab} ｜ 合作方式：{activeMode}
                      </p>
                    </div>
                    <button
                      onClick={() => setShowContactPanel(false)}
                      className="px-4 py-2 rounded-lg border border-white/20 text-slate-100 hover:bg-white/10 transition-colors"
                    >
                      收起
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="rounded-xl bg-white/[0.06] p-4 border border-white/12">
                      <div className="text-sm text-slate-400">步骤 1</div>
                      <div className="text-base font-semibold text-white mt-1">确认合作目标</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] p-4 border border-white/12">
                      <div className="text-sm text-slate-400">步骤 2</div>
                      <div className="text-base font-semibold text-white mt-1">匹配课程与实施路径</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] p-4 border border-white/12">
                      <div className="text-sm text-slate-400">步骤 3</div>
                      <div className="text-base font-semibold text-white mt-1">安排试点与落地支持</div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>

      {showJoinModal && (
        <div
          className="fixed inset-0 z-[260] bg-[#01030a]/78 backdrop-blur-sm flex items-start md:items-center justify-center p-3 md:p-6 overflow-y-auto"
          onClick={(event) => {
            event.stopPropagation();
            setShowJoinModal(false);
          }}
        >
          <div
            className="w-full max-w-[760px] max-h-[calc(100vh-1.5rem)] md:max-h-[calc(100vh-3rem)] my-auto rounded-[24px] border border-white/15 bg-gradient-to-br from-[#0b1731] via-[#071224] to-[#040814] shadow-[0_32px_100px_rgba(0,0,0,0.62)] overflow-hidden flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="px-5 md:px-7 pt-4 md:pt-5 pb-3 border-b border-white/10 relative bg-[#060e1f]/85 backdrop-blur-md">
              <h3 className="text-xl md:text-3xl font-black text-white text-center">加入我们</h3>
              <p className="text-xs md:text-[15px] text-slate-300 mt-1.5 text-center">填写信息，开启 AI 教育合作之旅</p>
              <button
                onClick={() => setShowJoinModal(false)}
                className="absolute right-5 top-5 text-slate-400 hover:text-white transition-colors"
                aria-label="关闭"
              >
                <i className="ph-bold ph-x text-2xl" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[0.88fr,1.12fr] overflow-y-auto overscroll-contain">
              <aside className="border-b lg:border-b-0 lg:border-r border-white/10 p-6 md:p-8 bg-white/[0.03]">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/35 px-3 py-1 text-xs text-blue-100 bg-blue-500/10">
                  <i className="ph-bold ph-navigation-arrow text-xs" />
                  合作路径已锁定
                </div>
                <h4 className="mt-4 text-2xl font-black text-white leading-tight">AURA 协作中枢</h4>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">我们已记录你当前的合作上下文，提交后将优先匹配最适合的落地方案与实施团队。</p>

                <div className="mt-6 space-y-3">
                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">触发来源</div>
                    <div className="text-sm text-white mt-1">{actionSource}</div>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">当前身份</div>
                    <div className="text-sm text-white mt-1">{activeIdentity === 'school' ? '学校/机构' : '教研/老师'}</div>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">应用场景</div>
                    <div className="text-sm text-white mt-1">{activeScene.tab}</div>
                  </div>
                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">合作方式</div>
                    <div className="text-sm text-white mt-1">{activeMode}</div>
                  </div>
                </div>
              </aside>

              <div className="px-6 md:px-8 py-5 md:py-6 space-y-5">
                <div>
                  <label className={fieldLabelClass}>联系人姓名</label>
                  <div className="relative">
                    <i className={`${fieldIconClass} ph-user`} />
                    <input
                      value={joinForm.name}
                      onChange={(event) => updateJoinField('name', event.target.value)}
                      placeholder="如何称呼您"
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={fieldLabelClass}>联系电话</label>
                  <div className="relative">
                    <i className={`${fieldIconClass} ph-phone`} />
                    <input
                      value={joinForm.phone}
                      onChange={(event) => updateJoinField('phone', event.target.value)}
                      placeholder="您的手机号码"
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={fieldLabelClass}>收取邀请码邮箱</label>
                  <div className="relative">
                    <i className={`${fieldIconClass} ph-envelope`} />
                    <input
                      value={joinForm.email}
                      onChange={(event) => updateJoinField('email', event.target.value)}
                      placeholder="用于接收平台邀请码"
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={fieldLabelClass}>学校/机构名称</label>
                  <div className="relative">
                    <i className={`${fieldIconClass} ph-buildings`} />
                    <input
                      value={joinForm.organization}
                      onChange={(event) => updateJoinField('organization', event.target.value)}
                      placeholder="您所在的学校或机构"
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={fieldLabelClass}>您的身份</label>
                    <select
                      value={joinForm.identity}
                      onChange={(event) => updateJoinField('identity', event.target.value)}
                      className={fieldInputNoIconClass}
                    >
                      <option>学校/机构管理者</option>
                      <option>教研员</option>
                      <option>一线教师</option>
                      <option>教育内容创作者</option>
                      <option>其他合作伙伴</option>
                    </select>
                  </div>
                  <div>
                    <label className={fieldLabelClass}>所在城市</label>
                    <input
                      value={joinForm.city}
                      onChange={(event) => updateJoinField('city', event.target.value)}
                      placeholder="例如：杭州"
                      className={fieldInputNoIconClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={fieldLabelClass}>合作意向</label>
                  <textarea
                    value={joinForm.intent}
                    onChange={(event) => updateJoinField('intent', event.target.value)}
                    placeholder="简单描述您的合作需求..."
                    rows={4}
                    className={fieldTextareaClass}
                  />
                </div>

                <button className="w-full h-12 md:h-14 rounded-2xl border border-blue-300/45 bg-gradient-to-r from-[#3468ff] via-[#4c5bf5] to-[#37b4ff] text-white text-[18px] md:text-[20px] font-bold shadow-[0_14px_38px_rgba(53,102,255,0.45)] hover:brightness-110 transition-all">
                  立即提交申请
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
