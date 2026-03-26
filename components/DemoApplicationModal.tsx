import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface DemoApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoApplicationModal: React.FC<DemoApplicationModalProps> = ({ isOpen, onClose }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    school: '',
    subject: '',
    phone: '',
    email: '',
    needs: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setFormData({ name: '', school: '', subject: '', phone: '', email: '', needs: '' });
      
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current, 
        { scale: 0.9, opacity: 0, y: 20 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" }
      );
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Construct email body
    const subject = `【AURA 试用申请】${formData.name} - ${formData.school}`;
    const body = `
姓名: ${formData.name}
学校/机构: ${formData.school}
执教学科/职务: ${formData.subject}
联系电话: ${formData.phone}
电子邮箱: ${formData.email}
需求描述:
${formData.needs}
    `.trim();

    // Open default mail client
    window.location.href = `mailto:441962661@qq.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog">
      <div 
        ref={overlayRef}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div 
        ref={modalRef}
        className="relative w-full max-w-md bg-[#111] rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-blue-900/20 to-transparent">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <i className="ph-fill ph-rocket-launch text-blue-500"></i>
            申请试用 Demo
          </h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            <i className="ph-bold ph-x"></i>
          </button>
        </div>

        <div className="p-6">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-2 animate-[bounce_1s_infinite]">
                <i className="ph-fill ph-check-circle text-4xl"></i>
              </div>
              <h4 className="text-xl font-bold text-white">申请已调起邮件客户端</h4>
              <p className="text-white/60 text-sm max-w-xs">
                请在弹出的邮件窗口中点击发送即可。<br/>如果未自动弹出，请手动发送邮件至<br/>
                <span className="text-blue-400 select-all">441962661@qq.com</span>
              </p>
              <button 
                onClick={onClose}
                className="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
              >
                关闭窗口
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-blue-400 font-bold uppercase tracking-wider ml-1">基本信息</label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="您的姓名"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                  />
                   <input
                    type="text"
                    name="subject"
                    required
                    placeholder="执教学科/职务"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                 <input
                    type="text"
                    name="school"
                    required
                    placeholder="所在学校 / 教育机构名称"
                    value={formData.school}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                  />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-purple-400 font-bold uppercase tracking-wider ml-1">联系方式</label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="手机号码"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all"
                  />
                   <input
                    type="email"
                    name="email"
                    required
                    placeholder="电子邮箱"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/40 font-bold uppercase tracking-wider ml-1">补充说明 (选填)</label>
                <textarea
                  name="needs"
                  rows={3}
                  placeholder="您目前的教学痛点，或对万物画布的期待..."
                  value={formData.needs}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? (
                  <>
                    <i className="ph-bold ph-spinner animate-spin"></i>
                    正在调起邮件...
                  </>
                ) : (
                  <>
                    发送申请邮件
                    <i className="ph-bold ph-paper-plane-right"></i>
                  </>
                )}
              </button>
              <p className="text-[10px] text-center text-white/30">
                点击后将自动唤起您的默认邮件客户端
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};


