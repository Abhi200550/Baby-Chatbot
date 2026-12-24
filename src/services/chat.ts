import { detectLanguage } from '../utils/languageDetector';
import { analyzeSentiment } from '../utils/sentimentAnalysis';

export { BabyChatbot } from '../utils/chatbotLogic';

export function describeMessage(text: string) {
  return { language: detectLanguage(text), sentiment: analyzeSentiment(text) };
}
