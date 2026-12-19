import { Bot, User } from 'lucide-react';

function formatPlainResponse(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/^\s*\*\s+/gm, '• ')
    .replace(/^\s*#{1,6}\s+/gm, '');
}

export default function ChatMessage({ item }) {
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-end gap-2.5">
        <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#003d4d] px-4 py-2.5 text-sm text-white shadow">
          <p className="whitespace-pre-wrap leading-relaxed">{item.message}</p>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200">
          <User className="h-4 w-4" />
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <div className="brand-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow">
          <Bot className="h-4 w-4" />
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
          <p className="whitespace-pre-wrap leading-relaxed">
            {formatPlainResponse(item.response)}
          </p>
        </div>
      </div>
    </div>
  );
}
