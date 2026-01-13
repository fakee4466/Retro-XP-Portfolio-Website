'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Square } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  zIndex: number;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const Window = ({ 
  id, 
  title, 
  isOpen, 
  isMinimized, 
  onClose, 
  onMinimize, 
  onFocus, 
  zIndex, 
  children, 
  icon, 
  className 
}: WindowProps) => {
  // Remove the if (!isOpen) check here because AnimatePresence handles it
  if (isMinimized) return null;

  return (
    <motion.div
      drag
      dragMomentum={false}
      onMouseDown={() => {
        console.log(`[Window] onMouseDown (focus) called. id: ${id}, zIndex: ${zIndex}`);
        onFocus();
      }}
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className={cn(
        "absolute min-w-[320px] max-w-[95vw] bg-[#ece9d8] border-2 border-[#003096] rounded-t-lg overflow-hidden xp-window-shadow",
        className
      )}
      style={{ zIndex }}
    >
      {/* Title Bar */}
      <div 
        className={cn(
          "h-8 flex items-center justify-between px-2 cursor-move",
          "bg-gradient-to-r from-[#0058e3] via-[#3f8cf3] to-[#0058e3]"
        )}
      >
        <div className="flex items-center gap-2">
          {icon && <div className="w-4 h-4">{icon}</div>}
          <span className="text-white font-bold text-sm" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-5 h-5 bg-[#245edb] border border-white/50 rounded flex items-center justify-center hover:brightness-110"
          >
            <Minus size={12} className="text-white" />
          </button>
          <button className="w-5 h-5 bg-[#245edb] border border-white/50 rounded flex items-center justify-center hover:brightness-110">
            <Square size={10} className="text-white" />
          </button>
          <button 
            onClick={onClose}
            className="w-5 h-5 bg-gradient-to-b from-[#e96e5c] to-[#c13522] border border-white/50 rounded flex items-center justify-center hover:brightness-110"
          >
            <X size={12} className="text-white" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-1 bg-[#ece9d8]">
        <div className="bg-white border border-[#919b9c] p-2 md:p-4 min-h-[200px] max-h-[70vh] overflow-auto">
          {children}
        </div>
      </div>
    </motion.div>
  );
};
