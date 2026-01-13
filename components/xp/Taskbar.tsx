'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Monitor, Volume2 } from 'lucide-react';

interface TaskbarProps {
  onStartClick: () => void;
  isStartOpen: boolean;
  windows: Array<{
    id: string;
    title: string;
    isOpen: boolean;
    isMinimized: boolean;
    icon: React.ReactNode;
    zIndex: number;
  }>;
  onWindowClick: (id: string) => void;
  activeWindowId: string | null;
}

export const Taskbar = ({ onStartClick, isStartOpen, windows, onWindowClick, activeWindowId }: TaskbarProps) => {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-[#245edb] via-[#3f8cf3] to-[#245edb] flex items-center z-[100] border-t border-[#003096]">
      {/* Start Button */}
      <button
        onClick={onStartClick}
        className={cn(
          "h-full px-4 flex items-center gap-2 italic font-bold text-white rounded-r-xl transition-all",
          "bg-gradient-to-b from-[#3c813c] via-[#4fa04f] to-[#3c813c] hover:brightness-110 active:brightness-90",
          "xp-start-button-shadow border-r border-[#215121]",
          isStartOpen && "brightness-90"
        )}
      >
        <div className="w-5 h-5 bg-white/20 rounded-sm flex items-center justify-center">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="w-1.5 h-1.5 bg-[#f35325]"></div>
            <div className="w-1.5 h-1.5 bg-[#81bc06]"></div>
            <div className="w-1.5 h-1.5 bg-[#05a6f0]"></div>
            <div className="w-1.5 h-1.5 bg-[#ffba08]"></div>
          </div>
        </div>
        <span className="text-sm italic" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>start</span>
      </button>

      {/* Taskbar Items Area */}
      <div className="flex-1 h-full flex items-center px-2 gap-1 overflow-x-auto no-scrollbar">
        {windows.filter(w => w.isOpen).map((win) => (
          <button
            key={win.id}
            onClick={() => onWindowClick(win.id)}
            className={cn(
              "h-[24px] min-w-[100px] md:min-w-[120px] max-w-[160px] px-2 flex items-center gap-2 rounded-sm text-xs text-white transition-all border border-black/20 shrink-0",
              activeWindowId === win.id && !win.isMinimized
                ? "bg-[#1e52b7] shadow-inner brightness-90" 
                : "bg-[#3c81f0] hover:bg-[#5296f5]"
            )}
          >
            <div className="shrink-0 w-4 h-4 flex items-center justify-center">
              {win.icon}
            </div>
            <span className="truncate font-medium">{win.title}</span>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="h-full bg-[#0997ff] border-l border-[#003096] px-3 flex items-center gap-3 text-white text-xs shadow-inner">
        <div className="flex items-center gap-2 opacity-80">
          <Volume2 size={14} />
          <Monitor size={14} />
        </div>
        <div className="font-medium min-w-[60px] text-center">
          {mounted ? time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
        </div>
      </div>
    </div>
  );
}
