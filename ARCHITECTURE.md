# Architecture: Second Brain

## Overview

Notes get lost across apps. By the time you need them, you cannot remember where they are. Save what you learn, find it later, and ask questions about it.

## Diagram

```mermaid
flowchart LR
  n0["Web app<br/><small>React</small>"]
  n1["Supabase Auth<br/><small>Accounts</small>"]
  n2["diary_entries<br/><small>Notes table</small>"]
  n3["ai-assistant<br/><small>Cloud function</small>"]
  n4["Language model<br/><small>Answers from notes</small>"]
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n2 --> n4
  n3 --> n4
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| Routes | `src/App.tsx` | Pages |
| Notes | `src/pages/Dashboard.tsx` | Create, search, edit |
| Assistant | `src/pages/AIChat.tsx` | Chat page |
| Sign-in | `src/contexts/AuthContext.tsx` | Session |
| Backend | `supabase/` | Tables and functions |

## Data flow

1. Sign in
2. Save a note with tags
3. Search the notes
4. Ask the assistant, which reads recent notes

## Key design decisions

- Notes and assistant share one table
- Notes are filtered by user id; the repository has row level rules only for the users table

## Limitations and current status

**Status:** Demo mode - interface tested with sample data

- Recorded with a local stand-in for Supabase
- The assistant reply in the video is a fixed sample
- The assistant reads only the 10 newest notes
