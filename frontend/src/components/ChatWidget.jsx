import React from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import ChatMessage from '../modular-components/ChatMessage';

export default function ChatWidget({
  chatOpen,
  onOpen,
  onClose,
  chatMessages,
  chatLoading,
  chatInput,
  setChatInput,
  onSend,
  messagesContainerRef,
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!chatOpen && (
        <button
          onClick={onOpen}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition transform hover:scale-110"
          title="Open chat"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {chatOpen && (
        <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 w-96 h-96 flex flex-col">
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">Inventory Assistant</h3>
            <button onClick={onClose} className="text-white hover:text-gray-200">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-700 text-slate-100 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-700 p-3 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && onSend()}
              placeholder="Ask about inventory..."
              className="flex-1 bg-slate-700 text-white rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
            />
            <button
              onClick={onSend}
              disabled={chatLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded px-3 py-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
