import api from './api.js';

export async function sendChatMessage(message) {
  const { data } = await api.post('/chatbot', { message });
  return data.chat;
}

export async function fetchChatHistory() {
  const { data } = await api.get('/chatbot/history');
  return data.history;
}
