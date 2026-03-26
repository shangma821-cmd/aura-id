import React, { useEffect, useRef, useState } from 'react';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // 设置默认音量
    audio.volume = 0.3;

    // 尝试自动播放
    const attemptPlay = async () => {
        try {
            await audio.play();
            setIsPlaying(true);
        } catch (err) {
            console.log("Autoplay blocked, waiting for interaction");
            setIsPlaying(false);
        }
    };

    attemptPlay();

    // 如果自动播放被拦截，添加全局点击监听来启动播放
    const handleGlobalClick = () => {
        if (!hasInteracted && audio.paused) {
            audio.play().then(() => {
                setIsPlaying(true);
                setHasInteracted(true);
            }).catch(() => {});
        }
    };

    window.addEventListener('click', handleGlobalClick, { once: true });
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-50">
        {/* 引用 public 目录下的 bgm.mp3 */}
        <audio ref={audioRef} src={`${import.meta.env.BASE_URL}bgm.mp3`} loop />
        
        <button
            onClick={togglePlay}
            className={`relative w-12 h-12 rounded-full backdrop-blur-xl border flex items-center justify-center transition-all duration-500 hover:scale-110 group overflow-hidden
            ${isPlaying 
                ? 'bg-blue-500/10 border-blue-500/50 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.3)]' 
                : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white hover:border-white/30'
            }`}
        >
            {/* 旋转的声波纹路背景 */}
            {isPlaying && (
                <div className="absolute inset-0 animate-[spin_3s_linear_infinite]">
                    <svg viewBox="0 0 100 100" className="w-full h-full p-1 opacity-30">
                        <path d="M50 10 A40 40 0 0 1 90 50 A40 40 0 0 1 50 90 A40 40 0 0 1 10 50 A40 40 0 0 1 50 10" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
                    </svg>
                </div>
            )}
            
            {/* 图标 */}
            <i className={`ph-fill ${isPlaying ? 'ph-music-notes' : 'ph-speaker-slash'} text-xl relative z-10 transition-transform duration-300 ${isPlaying ? 'scale-110' : ''}`}></i>
            
            {/* 播放时的跳动波形提示 */}
            {isPlaying && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5 items-end h-3">
                    <div className="w-0.5 bg-current animate-[music-bar_0.5s_ease-in-out_infinite] h-1"></div>
                    <div className="w-0.5 bg-current animate-[music-bar_0.7s_ease-in-out_infinite] h-2"></div>
                    <div className="w-0.5 bg-current animate-[music-bar_0.4s_ease-in-out_infinite] h-1.5"></div>
                </div>
            )}

            {/* CSS Animation for bars */}
            <style>{`
                @keyframes music-bar {
                    0%, 100% { height: 20%; opacity: 0.5; }
                    50% { height: 80%; opacity: 1; }
                }
            `}</style>
        </button>
    </div>
  );
};


