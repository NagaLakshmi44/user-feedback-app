export interface FeedbackItem {
  name: string;
  category: 'Bug' | 'Feature' | 'Other';
  message: string;
}