'use client';

import React, { useState, useMemo } from 'react';
import { Taskbar } from '@/components/xp/Taskbar';
import { StartMenu } from '@/components/xp/StartMenu';
import { Window } from '@/components/xp/Window';
import { Monitor, Mail, User as UserIcon, FileText } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { AboutMe } from '@/components/xp/AboutMe';
import { OutlookExpress } from '@/components/xp/OutlookExpress';
import { MyComputer } from '@/components/xp/MyComputer';

type WindowState = {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  icon: React.ReactNode;
};

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const audioRefs = React.useRef<Record<string, HTMLAudioElement | null>>({});
  const [windows, setWindows] = useState<WindowState[]>([
    { id: 'welcome', title: 'Welcome to Windows XP', isOpen: true, isMinimized: false, zIndex: 10, icon: <Monitor size={14} className="text-white" /> },
    { id: 'about', title: 'About John Doe', isOpen: false, isMinimized: false, zIndex: 11, icon: <UserIcon size={14} className="text-white" /> },
    { id: 'contact', title: 'Outlook Express - New Message', isOpen: false, isMinimized: false, zIndex: 12, icon: <Mail size={14} className="text-white" /> },
    { id: 'computer', title: 'My Computer', isOpen: false, isMinimized: false, zIndex: 13, icon: <Monitor size={14} className="text-white" /> },
  ]);

  const [maxZIndex, setMaxZIndex] = useState(20);

  React.useEffect(() => {
    setMounted(true);
    console.log(`[Hydration] Home component mounted.`);
  }, []);

  const playSound = React.useCallback((type: 'open' | 'close' | 'click') => {
    if (typeof window === 'undefined') return;
    
    const sounds = {
      open: 'https://assets.codepen.io/1538474/winxp_startup.mp3',
      close: 'https://assets.codepen.io/1538474/winxp_shutdown.mp3',
      click: 'https://assets.codepen.io/1538474/winxp_error.mp3'
    };
    
    try {
      if (!audioRefs.current[type]) {
        const audio = new window.Audio();
        
        // Handle element-level errors (e.g., source not found, codec not supported)
        audio.addEventListener('error', () => {
          console.warn(`[Audio] ${type} element failed to load source: ${audio.error?.message}`);
        });

        audio.src = sounds[type];
        audio.volume = 0.15;
        audioRefs.current[type] = audio;
      }

      const audio = audioRefs.current[type]!;
      
      // Reset to start if it was already played
      if (audio.readyState >= 2) {
        audio.currentTime = 0;
      }

      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // AbortError is common if play() is called again before the first one finishes
          if (error.name !== 'AbortError') {
            console.warn(`[Audio] ${type} playback failed:`, error.name);
          }
        });
      }
    } catch (e) {
      console.warn(`[Audio] Error in playSound for ${type}:`, e);
    }
  }, []);

  const openWindow = (id: string) => {
    playSound('open');
    setWindows(prev => prev.map(w => 
      w.id === id 
        ? { ...w, isOpen: true, isMinimized: false, zIndex: maxZIndex + 1 } 
        : w
    ));
    console.log(`[Window] openWindow called. id: ${id}, maxZIndex: ${maxZIndex}`);
    setMaxZIndex(prev => prev + 1);
    setIsStartOpen(false);
  };

  const closeWindow = (id: string) => {
    playSound('close');
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
    console.log(`[Window] closeWindow called. id: ${id}`);
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    console.log(`[Window] minimizeWindow called. id: ${id}`);
  };

  const focusWindow = (id: string) => {
    setWindows(prev => prev.map(w => 
      w.id === id 
        ? { ...w, isMinimized: false, zIndex: maxZIndex + 1 } 
        : w
    ));
    console.log(`[Window] focusWindow called. id: ${id}, maxZIndex: ${maxZIndex}`);
    setMaxZIndex(prev => prev + 1);
  };

  const handleTaskbarClick = (id: string) => {
    const win = windows.find(w => w.id === id);
    if (win?.isMinimized || win?.zIndex !== maxZIndex) {
      focusWindow(id);
    } else {
      minimizeWindow(id);
    }
    // Avoid stringifying circular structures (React icons)
    const winSummary = win ? { id: win.id, title: win.title, isOpen: win.isOpen, isMinimized: win.isMinimized } : null;
    console.log(`[Taskbar] handleTaskbarClick called. id: ${id}, win: ${JSON.stringify(winSummary)}, maxZIndex: ${maxZIndex}`);
  };

  const activeWindowId = useMemo(() => {
    const visibleWindows = windows.filter(w => w.isOpen && !w.isMinimized);
    if (visibleWindows.length === 0) return null;
    const id = visibleWindows.reduce((prev, current) => (prev.zIndex > current.zIndex) ? prev : current).id;
    
    // Avoid stringifying circular structures (React icons)
    const windowsSummary = windows.map(w => ({ id: w.id, title: w.title, isOpen: w.isOpen, isMinimized: w.isMinimized, zIndex: w.zIndex }));
    console.log(`[Window] activeWindowId calculated. activeWindowId: ${id}, windows: ${JSON.stringify(windowsSummary)}`);
    
    return id;
  }, [windows]);

  if (!mounted) return <div className="w-full h-screen bg-[#008080]" />;

  return (
    <main 
      className="relative w-full h-screen overflow-hidden bg-[#008080]"
      style={{
        backgroundImage: `url('https://upload.wikimedia.org/wikipedia/en/2/27/Bliss_%28Windows_XP%29.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
      onClick={() => isStartOpen && setIsStartOpen(false)}
    >
      {/* Mobile Warning */}
      <div className="md:hidden fixed inset-0 z-[200] bg-[#0058e3] text-white p-8 flex flex-col items-center justify-center text-center">
        <Monitor size={64} className="mb-4" />
        <h1 className="text-2xl font-bold mb-4">Desktop Experience Required</h1>
        <p>This portfolio is best viewed on a desktop screen to maintain the authentic Windows XP experience.</p>
      </div>

      {/* Desktop Icons */}
      <div className="p-4 grid grid-flow-col grid-rows-6 gap-4 w-fit">
        <div className="flex flex-col items-center gap-1 w-20 cursor-pointer group" onDoubleClick={() => openWindow('computer')}>
          <div className="w-12 h-12 flex items-center justify-center group-hover:bg-blue-500/30 rounded">
            <Monitor className="text-white" size={40} />
          </div>
          <span className="text-white text-xs text-center font-medium drop-shadow-md">My Computer</span>
        </div>

        <div className="flex flex-col items-center gap-1 w-20 cursor-pointer group" onDoubleClick={() => openWindow('about')}>
          <div className="w-12 h-12 flex items-center justify-center group-hover:bg-blue-500/30 rounded">
            <UserIcon className="text-white" size={40} />
          </div>
          <span className="text-white text-xs text-center font-medium drop-shadow-md">About Me</span>
        </div>

        <div className="flex flex-col items-center gap-1 w-20 cursor-pointer group" onDoubleClick={() => openWindow('contact')}>
          <div className="w-12 h-12 flex items-center justify-center group-hover:bg-blue-500/30 rounded">
            <Mail className="text-white" size={40} />
          </div>
          <span className="text-white text-xs text-center font-medium drop-shadow-md">Contact Me</span>
        </div>
      </div>

      {/* Windows */}
      <AnimatePresence>
        {windows.map(win => (
          <Window 
            key={win.id}
            id={win.id}
            title={win.title}
            isOpen={win.isOpen}
            isMinimized={win.isMinimized}
            zIndex={win.zIndex}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onFocus={() => focusWindow(win.id)}
            icon={win.icon}
            className={win.id === 'welcome' ? 'top-20 left-20' : win.id === 'about' ? 'top-32 left-32 w-[500px]' : win.id === 'contact' ? 'top-40 left-40 w-[600px]' : 'top-10 left-10 w-[650px]'}
          >
            {win.id === 'welcome' && (
              <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-bold text-[#003096]">Welcome to my Portfolio</h1>
                <p className="text-sm text-gray-700">
                  This is a fully functional Windows XP-inspired personal portfolio. 
                  Feel free to explore the desktop, open windows, and check out my work!
                </p>
                <div className="flex justify-end mt-4">
                  <button onClick={() => closeWindow('welcome')} className="px-6 py-1 bg-[#ece9d8] border-2 border-[#003096] text-sm font-medium hover:bg-gray-100 active:bg-gray-200">OK</button>
                </div>
              </div>
            )}
            {win.id === 'about' && <AboutMe />}
            {win.id === 'contact' && <OutlookExpress />}
            {win.id === 'computer' && <MyComputer onOpenFolder={(id) => console.log('Opening', id)} />}
          </Window>
        ))}
      </AnimatePresence>

      {/* Taskbar & Start Menu */}
      <StartMenu isOpen={isStartOpen} onClose={() => setIsStartOpen(false)} />
      <Taskbar 
        onStartClick={() => setIsStartOpen(!isStartOpen)} 
        isStartOpen={isStartOpen} 
        windows={windows}
        onWindowClick={handleTaskbarClick}
        activeWindowId={activeWindowId}
      />
    </main>
  );
}
