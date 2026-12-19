import { aiClient, GEMINI_MODEL } from '../config/gemini.js';
import * as taskModel from '../models/taskModel.js';
import * as chatModel from '../models/chatModel.js';
import { AppError } from '../middleware/errorMiddleware.js';
import { getTodayDateString } from '../utils/dateUtils.js';

/**
 * Generate an AI productivity response grounded in real MySQL task data.
 */
export async function processChatMessage(userId, message) {
  if (!aiClient) {
    throw new AppError(
      'Gemini API is not configured. Please set GEMINI_API_KEY in backend/.env.',
      503
    );
  }

  const [stats, priorityBreakdown, activeTasks, recentTurns] = await Promise.all([
    taskModel.getDashboardStats(userId),
    taskModel.getPriorityBreakdown(userId),
    taskModel.getCompactActiveTasks(userId, 25),
    chatModel.getRecentTurns(userId, 5),
  ]);

  const today = getTodayDateString();
  const systemInstruction = [
    `You are TaskFlow AI, a concise, practical productivity assistant.`,
    `Today's date is ${today}.`,
    `Always base numbers and task references strictly on the SQL-computed stats and active tasks below—never invent tasks.`,
    `Refer to tasks only by their title—never include internal IDs.`,
    `When suggesting priorities or daily schedules, factor in overdue status, due-today deadlines, priority (High > Medium > Low), and current status.`,
    `Write in clean plain text only: do not use Markdown formatting such as **, *, __, or #. Use simple "- " or "1. " lists when listing items.`,
    ``,
    `SQL_STATS: ${JSON.stringify({ ...stats, priorityBreakdown })}`,
    `ACTIVE_TASKS (max 25, sorted by urgency): ${JSON.stringify(activeTasks)}`,
  ].join('\n');

  const contents = [];
  for (const turn of recentTurns) {
    contents.push({ role: 'user', parts: [{ text: turn.message }] });
    contents.push({ role: 'model', parts: [{ text: turn.response }] });
  }
  contents.push({ role: 'user', parts: [{ text: message }] });

  let replyText;
  try {
    const response = await aiClient.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 700,
      },
    });
    replyText = response.text?.trim();
  } catch (err) {
    const status = err?.status || err?.code;
    if (status === 429 || String(err?.message).includes('RESOURCE_EXHAUSTED')) {
      throw new AppError('AI rate limit reached. Please wait a moment and try again.', 429);
    }
    console.error('[Gemini API Error]', err);
    throw new AppError('Failed to get a response from Gemini AI. Please try again.', 502);
  }

  if (!replyText) {
    replyText = 'I could not generate a response right now. Please try rephrasing your question.';
  }

  const saved = await chatModel.saveChat(userId, message, replyText);
  return saved;
}

export async function getHistory(userId) {
  return chatModel.getChatHistory(userId, 50);
}
