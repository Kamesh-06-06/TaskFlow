import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import * as chatbotService from '../../services/chatbotService.js';
import { getApiErrorMessage, hasAuthToken } from '../../services/api.js';
import { QUICK_AI_PROMPTS } from '../../utils/constants.js';
import ChatInput from './ChatInput.jsx';
import ChatMessage from './ChatMessage.jsx';
import Loader from '../common/Loader.jsx';

export default function Chatbot({ compact = false }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!hasAuthToken()) {
      setLoadingHistory(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        const history = await chatbotService.fetchChatHistory();
        if (active) setMessages(history);
      } catch (err) {
        if (active) setError(getApiErrorMessage(err, 'Failed to load chat history.'));
      } finally {
        if (active) setLoadingHistory(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleSend = async (text) => {
    if (!hasAuthToken()) {
      navigate('/login');
      return;
    }
    setError('');
    setSending(true);
    try {
      const saved = await chatbotService.sendChatMessage(text);
      setMessages((prev) => [...prev, saved]);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to reach TaskFlow AI.'));
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className={`glass-card flex flex-col overflow-hidden rounded-2xl ${
        compact ? 'h-[480px]' : 'h-[calc(100vh-11rem)] min-h-[500px]'
      }`}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="brand-gradient flex h-8 w-8 items-center justify-center rounded-lg text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">TaskFlow AI Assistant</h2>
            <p className="text-[11px] text-slate-400">Powered by Gemini &amp; live MySQL task data</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {loadingHistory ? (
          <Loader label="Loading conversation..." />
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Sparkles className="h-8 w-8 text-[#00c996]" />
            <p className="mt-3 text-sm font-semibold text-white">
              Ask anything about your tasks &amp; productivity
            </p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Try one of the quick prompts below to inspect deadlines, priorities, or get a daily schedule.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {QUICK_AI_PROMPTS.slice(0, compact ? 3 : 6).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  disabled={sending}
                  className="rounded-full border border-[#00c996]/30 bg-[#003d4d]/40 px-3 py-1.5 text-xs text-[#38e8bc] transition hover:bg-[#003d4d]/70 disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((item) => (
              <ChatMessage key={item.id} item={item} />
            ))}
            {sending && (
              <div className="text-xs text-slate-400" role="status" aria-live="polite">
                TaskFlow AI is analyzing your tasks...
              </div>
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length > 0 && !compact && (
        <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-2">
          {QUICK_AI_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSend(prompt)}
              disabled={sending}
              className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-[#00c996]/40 hover:text-[#38e8bc] disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="border-t border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs text-rose-300"
        >
          {error}
        </div>
      )}

      <ChatInput onSend={handleSend} disabled={sending} />
    </div>
  );
}
