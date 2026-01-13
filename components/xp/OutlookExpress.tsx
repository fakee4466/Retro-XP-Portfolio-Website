'use client';

import React, { useState } from 'react';
import { Mail, Send, Paperclip, X } from 'lucide-react';

export const OutlookExpress = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1500);
  };

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center justify-center py-10 gap-4">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
          <Send className="text-green-600" size={24} />
        </div>
        <p className="font-bold text-lg">Message Sent Successfully!</p>
        <button 
          onClick={() => setStatus('idle')}
          className="px-4 py-1 border border-gray-400 bg-gray-100 hover:bg-gray-200"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Outlook Toolbar */}
      <div className="flex items-center gap-4 border-b border-gray-300 pb-2 mb-4 overflow-x-auto">
        <button className="flex flex-col items-center gap-1 px-2 py-1 hover:bg-gray-200 rounded text-[10px]">
          <Send size={20} className="text-blue-600" />
          <span>Send</span>
        </button>
        <div className="w-[1px] h-8 bg-gray-300" />
        <button className="flex flex-col items-center gap-1 px-2 py-1 hover:bg-gray-200 rounded text-[10px]">
          <Paperclip size={20} className="text-gray-600" />
          <span>Attach</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 border-b border-gray-200 py-1">
          <span className="w-12 text-gray-500">To:</span>
          <span className="font-medium">portfolio@johndoe.com</span>
        </div>
        <div className="flex items-center gap-2 border-b border-gray-200 py-1">
          <span className="w-12 text-gray-500">Cc:</span>
          <input type="text" className="flex-1 outline-none" />
        </div>
        <div className="flex items-center gap-2 border-b border-gray-200 py-1">
          <span className="w-12 text-gray-500">Subject:</span>
          <input type="text" className="flex-1 outline-none font-bold" defaultValue="Hello from the web!" />
        </div>
        
        <textarea 
          required
          placeholder="Type your message here..."
          className="mt-4 w-full h-40 p-2 border border-gray-300 resize-none outline-none focus:border-blue-400"
        />

        <div className="flex justify-end mt-4">
          <button 
            type="submit"
            disabled={status === 'sending'}
            className="px-6 py-1 bg-[#ece9d8] border-2 border-[#003096] text-sm font-medium hover:bg-gray-100 active:bg-gray-200 disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>
    </div>
  );
};
