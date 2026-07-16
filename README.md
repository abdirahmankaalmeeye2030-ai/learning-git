# 🪘 Hadithi za Afrika — East African Story Weaver

An AI-powered storytelling studio that weaves **authentic, age-calibrated children's
stories in six languages** — English, Swahili (Kiswahili Sanifu), Somali (Af-Soomaali),
Luganda, Amharic (Ge'ez script) and Kinyarwanda — complete with a cultural glossary,
traditional flat-art illustrations and elder-narrated cassette audio.

## Features

**Left panel — story parameters**
- Protagonist name input.
- Compact age-group selector (`3–5`, `6–8`, `9–12`) with a dynamic subtext container
  explaining the cognitive parameters applied (word limits, sentence length, vocabulary
  complexity).
- Story-setting dropdown (Kilimanjaro, Zanzibar, Serengeti, Kigezi, Lalibela, Shebelle
  River) plus a **✍️ Write my own setting…** option that expands a responsive textarea.
- Moral dropdown (Undugu, Subira, Honesty, Respecting Nature) plus a **✍️ Write my own
  moral…** custom field.
- Language selector for all six languages.

**Right panel — presentation**
- 📖 **Story tab** — the woven tale, a child-friendly moral explanation, exactly 3
  cultural glossary words with phonetics, and a linguist's note.
- ✦ **Gemma Dual-Lang spark** — a gradient icon beside the story meta-tags. Tap it to
  open a floating language menu; picking a language instantly re-submits the same
  parameters and rewrites the story on the fly so children can compare languages.
- 🎨 **Traditional Artwork tab** — Imagen 4 paints the setting in a rich, warm,
  textured East African flat-art storybook style.
- 📻 **Storytelling Audio tab** — Gemini's dual-speaker TTS (Fenrir as the Elder,
  Aoede as the Child) is decoded from raw PCM into a real WAV binary and played
  through a vintage cassette deck with spinning reels and a live timeline scrubber.
- 🔔 No native `alert()`/`confirm()` — all feedback flows through custom-animated,
  timed toasts in warm obsidian-and-gold tones.

## Tech stack

- **React 18 + TypeScript + Vite**
- **`@google/genai`** SDK
  - `gemini-2.5-flash` with a strict `responseSchema` for structured story JSON
  - `imagen-4.0-generate-001` for artwork
  - `gemini-2.5-flash-preview-tts` with a multi-speaker voice config for narration
- Zero UI dependencies — hand-crafted CSS design system.

## Getting started

```bash
cp .env.example .env      # then set VITE_GEMINI_API_KEY
npm install
npm run dev               # http://localhost:5173
```

Get a free API key at [Google AI Studio](https://aistudio.google.com/apikey).

### Production build

```bash
npm run build             # type-checks then bundles to dist/
npm run preview
```

## ⚠️ Deploying for real users

`VITE_GEMINI_API_KEY` is embedded in the client bundle, which is fine for local use,
demos and hackathons. Before exposing the app publicly, move the three service calls in
`src/services/` behind a small backend proxy (Cloud Function / Express route) so the key
never ships to the browser, and add rate limiting there.

## Project structure

```
src/
├── App.tsx                    # State orchestration (weave / translate / paint / record)
├── constants.ts               # Age groups, settings, morals, languages
├── types.ts                   # StoryPayload schema & shared types
├── components/
│   ├── StoryForm.tsx          # Left panel input form
│   ├── StoryPanel.tsx         # Right panel with tabs & meta-tags
│   ├── TranslationSpark.tsx   # Gemma Dual-Lang floating language menu
│   ├── CassettePlayer.tsx     # Vintage tape deck with scrubber
│   └── Toast.tsx              # Obsidian-and-gold toast system
└── services/
    ├── client.ts              # Shared GoogleGenAI client + friendly errors
    ├── storyService.ts        # System instructions + structured JSON schema
    ├── imageService.ts        # Imagen 4 artwork
    └── ttsService.ts          # Dual-speaker TTS → WAV binary encoder
```
