To get **Antigravity** (or any high-velocity agent) to execute this project, you need to hand over a condensed, high-context technical brief.

Here is the unified execution summary for **PantryPilot**.

---

# 🚀 Project Brief: PantryPilot

**Category:** Daily Life / Life Hacker (JuaraVibeCoding)

**Objective:** A fullstack web app that uses multimodal AI to turn fridge photos or ingredient lists into structured, actionable recipes to reduce food waste.

### 📝 Product Overview (MVP)

* **Problem:** User has random ingredients and "decision fatigue."
* **Solution:** AI-powered recipe generator with structured output.
* **Core Flow:** Auth → Input (Text/Image) → AI Processing → Structured Recipe Cards → Save to Favorites.

### 🛠️ Tech Stack

* **Frontend:** Next.js (App Router), Tailwind CSS, Lucide React (Icons).
* **Backend:** Next.js Server Actions / API Routes.
* **Database & Auth:** Supabase (PostgreSQL + Auth).
* **AI:** Google Gemini 1.5 Flash (Multimodal for image/text).

### 📊 Database Schema (PostgreSQL)

1. **`profiles`**: `id (uuid, PK)`, `email (text)`, `created_at (timestamp)`.
2. **`recipes`**: `id (uuid, PK)`, `user_id (FK)`, `title (text)`, `instructions (jsonb)`, `cook_time (int)`, `created_at`.
3. **`recipe_ingredients`**: `id (uuid, PK)`, `recipe_id (FK)`, `name (text)`, `amount (text)`, `is_missing (boolean)`.

### ⚙️ Implementation Requirements

1. **AI Prompting:** Use Gemini to return a **strict JSON schema** to ensure the frontend can map ingredients and steps into UI components.
2. **Multimodal Support:** Enable `multipart/form-data` uploads for fridge photos to be processed by Gemini’s vision capabilities.
3. **UI/UX:** Mobile-first, "Clean Kitchen" aesthetic. Use loading skeletons during AI generation.
4. **Security:** Keep API keys in `.env` and use Supabase RLS (Row Level Security) to ensure users only see their own saved recipes.

### 🗺️ User Flow

1. **Landing:** Hero section explaining the "Fridge to Feast" value prop.
2. **Input:** Drag-and-drop image uploader or multi-tag text input.
3. **Processing:** Gemini parses ingredients → Suggests 3 recipes.
4. **Result:** Interactive recipe cards showing "What you have" vs. "What you need."
5. **Persistence:** One-click save to Supabase via `recipes` table.

**Execution Note:** Focus on the "Vibe"—the transition from an empty input to a beautiful, formatted recipe card should feel magical and instantaneous.