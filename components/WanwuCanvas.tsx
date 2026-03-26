import React from 'react';

interface ProductPoint {
  title: string;
  desc: string;
}

const PRODUCT_POINTS: ProductPoint[] = [
  {
    title: '一站接入 AI 全模态能力',
    desc: '统一调用文本、图像、音频、视频与 Agent，减少工具切换，在一个工作台完成创作与协作。',
  },
  {
    title: '把专业知识包装成可销售产品',
    desc: '快速搭建课程、辅导、社群与数字资源下载，把经验沉淀为可复用、可交付的知识资产。',
  },
  {
    title: '自动化销售、教学与用户运营',
    desc: '自动推进销售流程，辅助商业化与上课交付，并持续维护用户关系，提升运营效率。',
  },
];

export const WanwuCanvas: React.FC = () => {
  return (
    <div className="reveal-up grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-start xl:items-stretch">
      <div className="xl:col-span-5 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-5 md:p-6 xl:pt-16 shadow-[0_20px_60px_rgba(0,0,0,0.45)] xl:flex xl:flex-col">
        <div className="space-y-3 xl:space-y-0 xl:flex-1 xl:flex xl:flex-col xl:justify-between">
          {PRODUCT_POINTS.map((point, index) => (
            <div
              key={point.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 md:p-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[11px] font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <h4 className="text-white font-bold text-[17px] md:text-lg leading-tight">{point.title}</h4>
              </div>
              <p className="mt-2 text-white/65 text-[13px] md:text-sm leading-relaxed">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="xl:col-span-7 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-5 md:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-white font-bold text-xl md:text-2xl">展品演示视频</h3>
            <p className="text-white/50 text-xs md:text-sm mt-1">Demo Showcase</p>
          </div>
        </div>

        <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#06080d] aspect-video">
          <video
            controls
            preload="metadata"
            className="w-full h-full object-cover"
          >
            <source src={`${import.meta.env.BASE_URL}assets/product-demo.mp4`} type="video/mp4" />
            您的浏览器不支持视频播放。
          </video>
        </div>
      </div>
    </div>
  );
};
