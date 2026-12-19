import * as aiService from '../services/aiService.js';

export async function sendMessage(req, res, next) {
  try {
    const chat = await aiService.processChatMessage(req.user.id, req.body.message);
    res.status(201).json({ success: true, chat });
  } catch (err) {
    next(err);
  }
}

export async function getHistory(req, res, next) {
  try {
    const history = await aiService.getHistory(req.user.id);
    res.json({ success: true, history });
  } catch (err) {
    next(err);
  }
}
