# Second Brain - AI-Powered Personal Knowledge Graph

A secure, local-first personal knowledge management platform with automated AI tagging, sentiment categorization, and semantic search.

# Overview
Engineers and researchers face high cognitive overhead when organizing disparate technical thoughts, articles, and journal entries. Existing note-taking tools are static, lacking semantic relationships and contextual search. `Second Brain` introduces an automated, AI-driven tagging and indexing layer over note entries. By extracting important terms, calculating emotional sentiment indices, and generating automated summaries, the system transforms flat text entries into structured, queryable knowledge graphs synced to a cloud backend.

# Core Engineering Highlights
* **Automated Metadata Extraction Pipeline**: Parses raw text entries to calculate sentiment metrics, generate tags, and isolate critical terminologies.
* **Supabase Client Layer**: Integrates client-side JWT authentication with relational schema mappings in Supabase.
* **Dynamic AI Chat Interface**: Features an interactive RAG-like playground where users query their aggregated notes through natural language conversations.
* **Polished State Syncing**: Orchestrates component states across dashboard filters, editing dialog states, and real-time database updates.

# What Makes This Project Different
`Second Brain` is engineered beyond simple database storage. It maps out a custom schema (`diary_entries`) containing array fields for `important_terms` and `tags` beside float fields for `sentiment` scores. When a user logs a note, the system treats it as a node in a personal knowledge graph. The frontend is built with modular state isolation (React + TypeScript), allowing immediate UI updates while background synchronization tasks write back to Supabase.

# System Architecture
```mermaid
graph TD
    Client[React Frontend] --> |Auth Check| Auth[Auth Context]
    Client --> |CRUD Operations| DB[Supabase Client]
    DB --> |Diary Table Sync| Postgres[(PostgreSQL DB)]
    Client --> |Semantic Queries| AIChat[AI Chat Interface]
    AIChat --> |Context Retrieval| DB
```
* **Client Layer**: Modular React UI utilizing TypeScript for strict type-safety across authentication and entry structures.
* **Data Layer**: Supabase PostgreSQL database handling relational schema, user-level isolation, and transaction states.
* **Inference Proxy**: Integrates chat interfaces to query databases and generate real-time user metrics.

# Tech Stack & Engineering Rationale
* **React + Vite** -> Fast-refresh local development server and component-driven modular views.
* **TypeScript** -> Guarantees type-safety across diary schema definitions and Supabase integrations.
* **Supabase** -> Managed PostgreSQL backend providing instant RAG database access and secure user auth out of the box.
* **TailwindCSS** -> Sleek UI Styling with component isolation.

# Engineering Challenges Solved
* **State Sync and Local Transitions**: Managing reactive editing states while database writes are active can create jarring page reflows. The client implements optimistic UI updates, rendering notes instantly while transaction responses resolve in the background.

# Future Expansion
* **Local vector embeddings**: Integrate client-side embeddings models (e.g. transformers.js) for true local-first semantic note connections.
* **Automatic Graph Visualizer**: Render notes as interactive 3D nodes using D3.js or Three.js to expose cluster correlations.
* **Obsidian Import Sync**: Write CLI tools to import and parse Markdown files from Obsidian vaults automatically.

# Developer Notes
This system is the result of architectural experimentation around user knowledge graphs. The design evolved from a local-storage model to a fully synced database system. High emphasis was placed on modular routing and secure user-data boundaries, showing that developer environments can run fast client builds alongside cloud backends.
