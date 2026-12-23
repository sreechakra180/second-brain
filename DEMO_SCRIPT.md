# Demo script: Second Brain

Video: [watch the video](https://sreechakra180.github.io/project-videos/second-brain/) (3:04, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | The problem, on the live app | You learn something, write it down, and three weeks later you cannot find it. |
| 0:05 | The problem, on the live app | Second Brain keeps every note in one place, and lets you ask questions about them. |
| 0:10 | The problem, on the live app | This is the real interface. For the video, a local stand-in with sample notes replaces the cloud database. |
| 0:17 | Save and find a note | I add a new note with a few tags. It appears at the top of the list. |
| 0:23 | Save and find a note | Search works while I type. With the word join, only the note about S Q L is left. |
| 0:30 | Ask the assistant | On the assistant page, I ask about my notes. This reply is a fixed sample, because no model is connected here. |
| 0:38 | What it can do | These are the main features. Notes with tags. Search across all notes. Edit and delete. |
| 0:45 | What it can do | Also: assistant that reads your notes. Accounts with Supabase. |
| 0:50 | Architecture | The front end is a React app in TypeScript. It has no server of its own. |
| 0:55 | Architecture | Supabase does the work behind it: accounts, the notes table, and one cloud function. |
| 1:01 | Architecture | Only that function talks to the language model, so the model key never reaches the browser. |
| 1:07 | One run, step by step | Here is one run, step by step. Sign in. Save a note with tags. |
| 1:13 | One run, step by step | Then: search the notes. Ask the assistant, which reads recent notes. |
| 1:19 | How the code is organised | The code has 5 main parts: routes, notes, assistant, sign-in and backend. |
| 1:25 | How the code is organised | To read it, start with the routes. Its job: pages. |
| 1:30 | Loading the notes | Each query asks only for the notes of the signed in user, newest first. |
| 1:35 | Loading the notes | If something fails, the user sees a message, not an empty page. |
| 1:40 | What the assistant knows | Before each question, the page loads the ten newest notes. |
| 1:44 | What the assistant knows | They are sent along with the last five chat messages. So an older note is never seen, even if it has the answer. |
| 1:52 | The cloud function | The key comes from the server environment. If it is missing, the function stops with a clear error. |
| 1:58 | The cloud function | Then the notes become plain text inside the prompt. It is simple, and it works for a small number of notes. |
| 2:05 | Size of the code | The project has about 6,121 lines, but most of that is a library of ready made interface parts. |
| 2:13 | Size of the code | There are no automated tests yet. |
| 2:16 | Design choices | Supabase was chosen for speed: accounts and storage come ready, so the work goes into the product. |
| 2:23 | Design choices | Search runs in the browser. It is instant, but it needs all notes loaded first. |
| 2:29 | What a reviewer should know | The biggest question is privacy. This repository has database rules for the users table only, not for the notes. |
| 2:37 | What a reviewer should know | Without such rules on the live database, the filter in the page is not enough protection. |
| 2:43 | What a reviewer should know | And the model reads just ten notes, so real search over all notes is missing. |
| 2:48 | Run it yourself | To run it yourself, there are two commands. You find them in the README. |
| 2:53 | Run it yourself | Its status today: demo mode, interface tested with sample data. |
| 2:58 | Closing card | Next: write those rules down, then search all notes by meaning. |

<!-- detailed-video:end -->
