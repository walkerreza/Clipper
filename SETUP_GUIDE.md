# 🎬 CLIPPER - Setup Guide

Panduan lengkap untuk setup project Clipper dari awal.

---

## 📋 Prerequisites (Install Dulu)

### 1. Node.js (v18 atau lebih baru)
```bash
# Download dari: https://nodejs.org/
# Pilih LTS version

# Verifikasi instalasi:
node --version
npm --version
```

### 2. Git
```bash
# Sudah ada di Laragon, verifikasi:
git --version
```

### 3. FFmpeg (Untuk Video Processing)
```bash
# Download dari: https://www.gyan.dev/ffmpeg/builds/
# Pilih: ffmpeg-release-essentials.zip

# Extract ke: C:\ffmpeg
# Tambahkan ke PATH:
# 1. Buka System Properties > Environment Variables
# 2. Edit PATH, tambahkan: C:\ffmpeg\bin

# Verifikasi:
ffmpeg -version
```

### 4. Python (Untuk yt-dlp)
```bash
# Download dari: https://www.python.org/downloads/
# ✅ Centang "Add Python to PATH" saat install

# Verifikasi:
python --version
pip --version
```

### 5. yt-dlp (Video Downloader)
```bash
# Install via pip:
pip install yt-dlp

# Verifikasi:
yt-dlp --version
```

---

## 🚀 Step 1: Create Next.js Project

Buka terminal di folder `C:\laragon\www\Clipper`:

```bash
# Hapus folder .git dulu jika ada
Remove-Item -Recurse -Force .git

# Create Next.js project
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

Pilih opsi:
- ✅ Would you like to use TypeScript? **Yes**
- ✅ Would you like to use ESLint? **Yes**
- ✅ Would you like to use Tailwind CSS? **Yes**
- ✅ Would you like to use `src/` directory? **Yes**
- ✅ Would you like to use App Router? **Yes**
- ✅ Would you like to customize the default import alias? **No**

---

## 📦 Step 2: Install Dependencies

```bash
# UI Components & Animation
npm install framer-motion lucide-react clsx tailwind-merge

# Video Player
npm install video.js @types/video.js

# AI Integration (Gemini)
npm install @google/generative-ai

# Form & Validation
npm install zod react-hook-form @hookform/resolvers

# HTTP Client
npm install axios

# Utilities
npm install nanoid

# Development
npm install -D @types/node
```

---

## 🔑 Step 3: Setup Environment Variables

Buat file `.env.local` di root project:

```bash
# .env.local

# ============================================
# GEMINI AI (REQUIRED)
# Get API Key: https://aistudio.google.com/app/apikey
# ============================================
GEMINI_API_KEY=your_gemini_api_key_here

# ============================================
# APP CONFIG
# ============================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Clipper

# ============================================
# VIDEO PROCESSING
# ============================================
UPLOAD_DIR=./public/uploads
OUTPUT_DIR=./public/outputs
MAX_VIDEO_DURATION=600
```

### Cara Dapat Gemini API Key (GRATIS):
1. Buka https://aistudio.google.com/app/apikey
2. Login dengan Google Account
3. Klik "Create API Key"
4. Copy key dan paste ke `.env.local`

---

## 📁 Step 4: Create Folder Structure

```bash
# Buat folder-folder yang dibutuhkan
mkdir -p src/components/ui
mkdir -p src/components/features
mkdir -p src/lib
mkdir -p src/hooks
mkdir -p src/types
mkdir -p src/app/api/clip
mkdir -p src/app/api/analyze
mkdir -p src/app/api/download
mkdir -p public/uploads
mkdir -p public/outputs
```

Struktur folder akhir:
```
Clipper/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/      # AI analysis endpoint
│   │   │   ├── clip/         # Video clipping endpoint
│   │   │   └── download/     # Video download endpoint
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/               # Reusable UI components
│   │   └── features/         # Feature-specific components
│   ├── lib/
│   │   ├── gemini.ts         # Gemini AI client
│   │   ├── ffmpeg.ts         # FFmpeg utilities
│   │   ├── ytdlp.ts          # yt-dlp utilities
│   │   └── utils.ts          # Helper functions
│   ├── hooks/                # Custom React hooks
│   └── types/                # TypeScript types
├── public/
│   ├── uploads/              # Downloaded videos
│   └── outputs/              # Processed clips
├── .env.local
├── package.json
└── tailwind.config.ts
```

---

## 🎨 Step 5: Configure Tailwind (Dark Theme)

Edit `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom color palette for Clipper
        clipper: {
          bg: '#0a0a0f',
          card: '#12121a',
          border: '#1e1e2e',
          primary: '#8b5cf6',
          secondary: '#06b6d4',
          accent: '#f43f5e',
          text: '#e2e8f0',
          muted: '#64748b',
        }
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 🎯 Step 6: Setup Base Files

### 6.1 Create `src/lib/utils.ts`:

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function extractVideoId(url: string): { platform: string; id: string } | null {
  const patterns = {
    youtube: /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    tiktok: /tiktok\.com\/@[\w.-]+\/video\/(\d+)/,
    instagram: /instagram\.com\/(?:p|reel)\/([a-zA-Z0-9_-]+)/,
    facebook: /facebook\.com\/.*\/videos\/(\d+)/,
  };

  for (const [platform, pattern] of Object.entries(patterns)) {
    const match = url.match(pattern);
    if (match) {
      return { platform, id: match[1] };
    }
  }
  return null;
}
```

### 6.2 Create `src/lib/gemini.ts`:

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const geminiModel = genAI.getGenerativeModel({ 
  model: "gemini-1.5-pro" 
});

export async function analyzeTranscript(transcript: string, platform: string) {
  const prompt = `
Kamu adalah AI expert untuk konten viral di social media.

Analisis transcript video berikut dan temukan momen-momen terbaik untuk dijadikan clip pendek di ${platform}.

TRANSCRIPT:
${transcript}

Berikan response dalam format JSON:
{
  "clips": [
    {
      "title": "Judul clip yang catchy",
      "start_time": "MM:SS",
      "end_time": "MM:SS", 
      "duration_seconds": number,
      "reason": "Mengapa momen ini berpotensi viral",
      "caption_suggestion": "Suggest caption untuk post",
      "hashtags": ["hashtag1", "hashtag2"],
      "viral_score": 1-10
    }
  ],
  "overall_analysis": "Analisis singkat video keseluruhan"
}

Temukan 3-5 momen terbaik. Durasi clip ideal: 15-60 detik.
`;

  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  // Parse JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error("Failed to parse AI response");
}
```

### 6.3 Create `src/types/index.ts`:

```typescript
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
```

---

## ✅ Step 7: Test Setup

```bash
# Run development server
npm run dev
```

Buka http://localhost:3000 - harus muncul halaman Next.js default.

---

## 📝 Checklist Setup

- [ ] Node.js v18+ terinstall
- [ ] FFmpeg terinstall dan ada di PATH
- [ ] Python + yt-dlp terinstall
- [ ] Next.js project created
- [ ] Dependencies terinstall
- [ ] `.env.local` dengan Gemini API key
- [ ] Folder structure created
- [ ] Tailwind configured
- [ ] Base files created
- [ ] Development server berjalan

---

## 🚀 Next Steps (Setelah Setup)

Setelah setup selesai, hubungi saya untuk:

1. **UI Components** - Buat tampilan utama Clipper
2. **API Endpoints** - Video download, analyze, clip
3. **Video Processing** - FFmpeg integration
4. **AI Features** - Gemini integration untuk analisis
5. **Export System** - Generate clips untuk berbagai platform

---

## 🆘 Troubleshooting

### FFmpeg tidak ditemukan
```bash
# Pastikan path benar
where ffmpeg
# Jika tidak ada, restart terminal setelah add ke PATH
```

### yt-dlp error
```bash
# Update yt-dlp
pip install --upgrade yt-dlp
```

### Gemini API error
- Pastikan API key benar
- Cek quota di https://aistudio.google.com/

---

**Ready? Setelah setup selesai, kita lanjut buat UI! 🎬**

