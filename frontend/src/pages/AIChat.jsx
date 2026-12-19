import Chatbot from '../components/chatbot/Chatbot.jsx';

export default function AIChat() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Productivity Assistant</h1>
        <p className="text-sm text-slate-400">
          Get real-time insights on remaining tasks, overdue deadlines, priorities, and daily schedules.
        </p>
      </div>
      <Chatbot />
    </div>
  );
}
