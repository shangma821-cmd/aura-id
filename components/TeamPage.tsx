import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

type TeamMember = {
  name: string;
  role: string;
  initial: string;
  desc: string;
  color: string;
};

interface TeamPageProps {
  onBack: () => void;
  coreTeam: TeamMember[];
  supportTeam: TeamMember[];
}

const CENTER_SECTIONS = [
  {
    title: '组建背景',
    paragraphs: [
      '习近平总书记强调，人工智能是引领新一轮科技革命和产业变革的战略性技术，是推动我国产业升级和生产力跃升的重要战略资源。',
      '《新一代人工智能发展规划》与《高等学校人工智能创新行动计划》提出，要支持高校组建人工智能、脑科学和认知科学等交叉创新团队。',
      '在此背景下，浙江大学成立智能教育研究中心，由浙江大学计算机科学与技术学院、教育学院、心理与行为科学系联合建设。中心以教育为核心、以人工智能为驱动、以心理学与脑科学为认知支撑，承担“交叉学科融合赋能，引领智能教育未来”的使命。'
    ]
  },
  {
    title: '发展使命',
    paragraphs: [
      '全面贯彻教育强国战略与人工智能国家战略，推动人工智能与教育深度融合。',
      '将大模型技术应用于未来教育场景，促进教育内容智能化、技术创新应用与平台资源贯通，高效构建智能教育平台、课程体系与新模式。',
      '探索人工智能与教学空间、教学资源、教学模式融合的新方法与新路径，服务教育现代化与数字教育变革。'
    ]
  },
  {
    title: '建设目标',
    paragraphs: [
      '以国家战略需求为指引，以《中国教育现代化2035》为目标，承担国家重大项目，打造顶尖交叉学科团队。',
      '赋能区域未来教育，对接行业关键需求，形成重大研究成果并引领行业科技创新。',
      '用约 10 年时间建成全国具有重大影响力的智能教育研究中心。'
    ]
  },
  {
    title: '组织架构',
    paragraphs: [
      '中心聘请中国工程院院士、中国工程院原常务副院长、浙江大学原校长潘云鹤教授担任顾问。',
      '中国工程院院士陈纯教授担任专家委员会主任，浙江大学求是特聘教授吴飞担任首席科学家，北京师范大学中国教育创新研究院副院长康长运担任首席教育专家。',
      '团队汇聚院士、求是特聘教授、国家级高层次人才、百人计划研究员与青年科学家，形成一流交叉学科人才结构。'
    ]
  },
  {
    title: '政产学研机制',
    paragraphs: [
      '面向智能教育重大研究课题，开展基础理论、关键技术、教育平台与标准体系研究。',
      '面向区域未来教育需求，以人工智能技术赋能未来学校与学习空间，提升职业教育水平。',
      '面向教育科技企业关键研发需求，推进智能教育技术创新与应用示范。',
      '面向学校人工智能教育，构建标准、课程体系、数字资源与师资培训协同的人才培养链。'
    ]
  }
];

const AURA_STREAMS = [
  {
    title: '模型研究',
    en: 'Model Research',
    icon: 'ph-brain',
    desc: '以 PDAL 与元能力框架为主线，持续优化 AI 时代的学习模型与认知闭环。',
    color: 'blue'
  },
  {
    title: '平台产品',
    en: 'Product Platform',
    icon: 'ph-cube-focus',
    desc: '围绕“万物画布”构建 AI 协同创作平台，支撑课程设计、交互创作与教学管理。',
    color: 'purple'
  },
  {
    title: '教学落地',
    en: 'Educational Delivery',
    icon: 'ph-rocket-launch',
    desc: '通过课程研发、学校合作与案例验证，把研究与产品能力转化为真实教学价值。',
    color: 'blue'
  }
];

const MemberCard: React.FC<{ member: TeamMember; compact?: boolean; className?: string }> = ({ member, compact = false, className = '' }) => {
  const isBlue = member.color === 'blue';
  return (
    <article className={`team-member-card rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-white/20 ${compact ? 'p-4 md:p-5' : 'p-6 md:p-7'} ${className}`}>
      <div className="flex items-center gap-4">
        <div className={`${compact ? 'w-10 h-10 text-base' : 'w-12 h-12 text-lg'} rounded-xl border flex items-center justify-center font-serif ${isBlue ? 'border-blue-400/30 text-blue-300 bg-blue-500/10' : 'border-purple-400/30 text-purple-300 bg-purple-500/10'}`}>
          {member.initial}
        </div>
        <div className="min-w-0">
          <h4 className={`text-white font-bold leading-tight ${compact ? 'text-base' : 'text-lg'}`}>{member.name}</h4>
          <p className={`${compact ? 'text-[10px]' : 'text-[11px]'} uppercase tracking-[0.18em] mt-1 ${isBlue ? 'text-blue-300/90' : 'text-purple-300/90'}`}>{member.role}</p>
        </div>
      </div>
      <p className={`leading-relaxed ${compact ? 'text-[13px] mt-3 text-white/58' : 'text-sm mt-4 text-white/65'}`}>
        {member.desc}
      </p>
    </article>
  );
};

export const TeamPage: React.FC<TeamPageProps> = ({ onBack, coreTeam, supportTeam }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.team-section-reveal',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.2, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.team-member-card',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.04, delay: 0.35, ease: 'power2.out' }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef} className="min-h-screen w-full bg-[#05060a] text-white relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.16),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(168,85,247,0.12),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.08),transparent_45%)]"></div>
        <div className="absolute top-[-220px] left-[-180px] w-[420px] h-[420px] rounded-full bg-blue-500/10 blur-[120px]"></div>
        <div className="absolute bottom-[-260px] right-[-160px] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[140px]"></div>
      </div>

      <nav className="fixed top-0 w-full z-40 px-5 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-3 rounded-full border border-white/15 bg-black/45 backdrop-blur-md px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-white/85 hover:border-blue-400/50 hover:text-white transition-all">
            <i className="ph-bold ph-arrow-left text-sm" />
            返回主站
          </button>

          <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 backdrop-blur-md">
            <button onClick={() => scrollToSection('center-intro')} className="px-3 py-1.5 text-xs rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all">研究中心</button>
            <button onClick={() => scrollToSection('aura-intro')} className="px-3 py-1.5 text-xs rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all">项目组</button>
            <button onClick={() => scrollToSection('team-members')} className="px-3 py-1.5 text-xs rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all">团队介绍</button>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
              <i className="ph-bold ph-infinity text-white" />
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-blue-300">AURA TEAM</span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-28 md:pt-32 pb-24 px-5 md:px-8">
        <section id="center-intro" className="team-section-reveal max-w-7xl mx-auto mt-4 md:mt-6">
          <div className="mb-6 md:mb-7">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-300/80 mb-3">Section 01</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600">
              浙江大学智能教育研究中心
            </h2>
            <p className="mt-5 text-white/68 leading-relaxed max-w-4xl">
              研究中心由浙江大学计算机科学与技术学院、教育学院、心理与行为科学系联合建设，聚焦人工智能赋能教育的核心问题，
              以教育为核心、以人工智能为驱动、以心理学和脑科学为认知支撑，推进交叉学科深度协同。
            </p>
          </div>

          <div className="mb-3 rounded-xl border border-blue-300/20 bg-blue-500/10 px-5 py-3 text-sm text-blue-100/90">
            联合建设单位：浙江大学计算机科学与技术学院、教育学院、心理与行为科学系
          </div>

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-md">
            <div className="space-y-8">
              {CENTER_SECTIONS.map((item, index) => (
                <section
                  key={item.title}
                  className={index === CENTER_SECTIONS.length - 1 ? '' : 'pb-8 border-b border-white/10'}
                >
                  <h3 className="text-lg md:text-xl font-bold text-white mb-4">{item.title}</h3>
                  <div className="space-y-3">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm text-white/68 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>

          <div className="mt-8 rounded-2xl border border-blue-400/20 bg-blue-500/10 px-6 py-5 text-sm text-blue-100/90">
            资料依据：《浙江大学智能教育研究中心介绍（2025.8）》
          </div>
        </section>

        <section id="aura-intro" className="team-section-reveal max-w-7xl mx-auto mt-24">
          <div className="mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-300/80 mb-3">Section 02</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600">
              AURA 元能力项目组
            </h2>
            <p className="mt-5 text-white/68 leading-relaxed md:whitespace-nowrap">
              AURA 元能力项目组由研究、产品与教学团队协同组成，围绕 AI 时代青少年的核心能力培养，
              构建从理论模型到平台工具、再到课程场景的完整闭环。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {AURA_STREAMS.map((stream) => (
              <article key={stream.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/25">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${stream.color === 'blue' ? 'border-blue-300/35 bg-blue-500/15 text-blue-200' : 'border-purple-300/35 bg-purple-500/15 text-purple-200'}`}>
                  <i className={`ph-fill ${stream.icon} text-xl`} />
                </div>
                <h3 className="text-xl font-bold text-white">{stream.title}</h3>
                <p className={`text-[11px] uppercase tracking-[0.18em] mt-1 ${stream.color === 'blue' ? 'text-blue-300/85' : 'text-purple-300/85'}`}>
                  {stream.en}
                </p>
                <p className="mt-4 text-sm text-white/66 leading-relaxed">{stream.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="team-members" className="team-section-reveal max-w-7xl mx-auto mt-24">
          <div className="mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-300/80 mb-3">Section 03</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600">
              团队介绍
            </h2>
            <p className="mt-5 text-white/68 leading-relaxed md:whitespace-nowrap">
              团队由管理团队与教研团队共同构成。管理团队聚焦战略、技术与产品方向，教研团队覆盖课程研发、课堂设计与学习成效评估等关键环节。
            </p>
          </div>

          <div className="mb-8 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
            <h3 className="text-xl md:text-2xl font-bold text-white">管理团队</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {coreTeam.map((member) => (
              <MemberCard key={`${member.name}-${member.role}`} member={member} compact className="h-full" />
            ))}
          </div>

          <div className="mt-14 mb-8 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
            <h3 className="text-xl md:text-2xl font-bold text-white">教研团队</h3>
          </div>

          <p className="mt-5 text-white/68 leading-relaxed md:whitespace-nowrap mb-6">
            教研团队围绕课程研发、课堂设计与学习成效评估协同推进，支撑项目在真实教学场景中的高质量落地。
          </p>

          <div className="grid grid-cols-1 gap-4">
            {supportTeam.map((member) => (
              <MemberCard
                key={`${member.name}-${member.role}`}
                member={member}
                compact
                className="h-full bg-white/[0.02]"
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};
