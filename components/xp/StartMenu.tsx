'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { User, Folder, FileText, Settings, Search, HelpCircle, LogOut, Power } from 'lucide-react';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StartMenu = ({ isOpen, onClose }: StartMenuProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed bottom-8 left-0 w-full max-w-[380px] bg-white rounded-t-lg overflow-hidden z-[90] shadow-2xl border-2 border-[#003096]">
      {/* Header */}
      <div className="h-16 bg-gradient-to-r from-[#1d5ad3] to-[#428eff] p-2 flex items-center gap-3 border-b border-[#003096]">
        <div className="w-12 h-12 rounded-md border-2 border-white/50 bg-[#428eff] flex items-center justify-center overflow-hidden">
          <User className="text-white" size={32} />
        </div>
        <span className="text-white font-bold text-lg" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
          Guest User
        </span>
      </div>

      {/* Content */}
      <div className="flex h-[400px]">
        {/* Left Side (Programs) */}
        <div className="flex-1 bg-white p-2 flex flex-col gap-1">
          <div className="text-[11px] font-bold text-gray-400 px-2 py-1 border-b mb-1">Frequently Used</div>
          {[
            { icon: <Folder className="text-yellow-500" size={20} />, name: 'My Documents' },
            { icon: <FileText className="text-blue-500" size={20} />, name: 'Projects' },
            { icon: <Search className="text-gray-500" size={20} />, name: 'Search' },
          ].map((item, i) => (
            <button key={i} className="flex items-center gap-3 p-2 hover:bg-[#2f71cd] hover:text-white rounded group text-sm">
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
          <div className="mt-auto border-t pt-2">
            <button className="w-full flex items-center justify-between p-2 hover:bg-[#2f71cd] hover:text-white rounded text-sm font-bold">
              <span>All Programs</span>
              <span className="text-[#ff8a00]">▶</span>
            </button>
          </div>
        </div>

        {/* Right Side (System) */}
        <div className="w-[160px] bg-[#d3e5fa] border-l border-[#91b0df] p-2 flex flex-col gap-1">
          {[
            { icon: <Folder className="text-[#4a6ea9]" size={18} />, name: 'My Computer' },
            { icon: <Folder className="text-[#4a6ea9]" size={18} />, name: 'My Music' },
            { icon: <Folder className="text-[#4a6ea9]" size={18} />, name: 'My Pictures' },
            { icon: <Settings className="text-[#4a6ea9]" size={18} />, name: 'Control Panel' },
            { icon: <HelpCircle className="text-[#4a6ea9]" size={18} />, name: 'Help and Support' },
          ].map((item, i) => (
            <button key={i} className="flex items-center gap-2 p-1.5 hover:bg-[#2f71cd] hover:text-white rounded text-xs font-bold text-[#003096]">
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="h-12 bg-gradient-to-r from-[#1d5ad3] to-[#428eff] p-2 flex justify-end items-center gap-4 border-t border-[#003096]">
        <button className="flex items-center gap-1 text-white text-xs font-bold hover:brightness-110">
          <div className="bg-[#ff8a00] p-0.5 rounded">
            <LogOut size={14} />
          </div>
          Log Off
        </button>
        <button className="flex items-center gap-1 text-white text-xs font-bold hover:brightness-110">
          <div className="bg-[#cc0000] p-0.5 rounded">
            <Power size={14} />
          </div>
          Turn Off
        </button>
      </div>
    </div>
  );
};
