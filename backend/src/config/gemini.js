import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

/**
 * Lazily initialized Google GenAI client.
 * Returns null if GEMINI_API_KEY is not configured.
 */
export const aiClient = apiKey && apiKey !== 'your_google_gemini_api_key'
  ? new GoogleGenAI({ apiKey })
  : null;

export const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
