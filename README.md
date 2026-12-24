# Second Brain

Save what you learn, find it later, and ask questions about it.

<!-- demo:start -->
[![Watch the demo of Second Brain](https://sreechakra180.github.io/project-videos/second-brain/thumb.jpg)](https://sreechakra180.github.io/project-videos/second-brain/)

**[Watch the video](https://sreechakra180.github.io/project-videos/second-brain/)** (3:13, AI voice) · [Google Drive](https://drive.google.com/file/d/1vY7bqCvFlAdb6vy__a8b7VOBeUQ6x74o/view) · **[MP4 file](https://sreechakra180.github.io/project-videos/second-brain/video.mp4)** · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Demo mode - interface tested with sample data
<!-- demo:end -->

## The problem

Notes get lost across apps. By the time you need them, you cannot remember where they are.

## What it does

- Notes with tags
- Search across all notes
- Edit and delete
- Assistant that reads your notes
- Accounts with Supabase

## How it works

```mermaid
flowchart LR
    n00["Web app<br/>React"]
    n10["Supabase Auth<br/>Accounts"]
    n20["diary_entries<br/>Notes table"]
    n21["ai-assistant<br/>Cloud function"]
    n30["Language model<br/>Answers from notes"]
    n00 --> n10
    n10 --> n20
    n10 --> n21
    n20 --> n30
    n21 --> n30
```

| Part | Where | What it does |
|---|---|---|
| Routes | `src/App.tsx` | Pages |
| Notes | `src/pages/Dashboard.tsx` | Create, search, edit |
| Assistant | `src/pages/AIChat.tsx` | Chat page |
| Sign-in | `src/contexts/AuthContext.tsx` | Session |
| Backend | `supabase/` | Tables and functions |

## Design decisions

- Notes and assistant share one table
- Notes are filtered by user id; the repository has row level rules only for the users table

## Run it

```
npm install
npm run dev
```

## Built with

React, TypeScript, Vite, Supabase, shadcn/ui, Tailwind CSS

## Known limits

- Recorded with a local stand-in for Supabase
- The assistant reply in the video is a fixed sample
