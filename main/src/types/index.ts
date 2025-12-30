export interface VideoInfo {
    id: string;
    platform: string;
    title: string;
    duration: number;
    thumbnail: string;
    url: string;
  }
  
  export interface ClipSuggestion {
    title: string;
    start_time: string;
    end_time: string;
    duration_seconds: number;
    reason: string;
    caption_suggestion: string;
    hashtags: string[];
    viral_score: number;
  }
  
  export interface AnalysisResult {
    clips: ClipSuggestion[];
    overall_analysis: string;
  }
  
  export type Platform = 'youtube' | 'tiktok' | 'instagram' | 'facebook';
  
  export type AspectRatio = '9:16' | '1:1' | '16:9' | '4:5';
  
  export interface ExportSettings {
    aspectRatio: AspectRatio;
    platform: Platform;
    addCaptions: boolean;
    quality: 'low' | 'medium' | 'high';
  }
  