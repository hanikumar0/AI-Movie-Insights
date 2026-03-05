# MVP Technical Documentation

## Project
AI Movie Insight Builder

---

# Tech Stack

- **Core**: Next.js 14 (App Router), TypeScript 5, React 18
- **Styling**: TailwindCSS, Lucide React (Icons)
- **Validation**: Zod (for input and API schema validation)
- **AI Integration**: OpenAI SDK (GPT-4o-mini) or Google AI SDK (Gemini 1.5 Flash)
- **Data Fetching**: Axios / Native Fetch API
- **Testing**: Jest, React Testing Library, Playwright (E2E)
- **Deployment**: Vercel

---

app/
  (dashboard)/
    page.tsx           # Main Insight Builder Page
    layout.tsx         # Dashboard Layout
  api/
    insights/
      route.ts         # Main API Handler
components/
  ui/                  # Base UI Components (shadcn/ui style)
    Input.tsx
    Button.tsx
    Card.tsx
    Badge.tsx
  movie/               # Movie-specific components
    MovieCard.tsx
    MovieInput.tsx
    SentimentBox.tsx
lib/
  api/                 # API Client logic
    omdb.ts            # OMDb Service
    ai.ts              # AI Insight Service
    reviews.ts         # Review Aggregator
  utils/               # Local Utilities
    validation.ts      # Zod Schemas
    formatting.ts
types/
  movie.ts             # Shared TypeScript Interfaces
  ai.ts
tests/
  unit/
  integration/
  e2e/

---

# Core Modules

## validation.ts

Uses **Zod** to enforce strict input validation.
- **Rule**: Must be a string starting with 'tt' followed by 7-8 digits.
- **Regex**: `/^tt\d{7,8}$/`

---

## omdb.ts

Responsible for retrieving structured movie metadata.
- **Client**: Axios with retry logic.
- **Error Handling**: Graceful fallback if poster or plot is missing.

---

## reviews.ts

Aggregates audience feedback.
- **Source**: RapidAPI (e.g., Movie Database Alternative) or curated review APIs.
- **Note**: Avoids raw scraping to maintain stability and compliance with TOS.

---

## ai.ts

Generates high-quality sentiment analysis using structured prompts.
- **System Prompt**: "You are a film critic AI. Analyze the following audience reviews..."
- **Output Format**: Enforced JSON (using OpenAI JSON mode or Gemini response_mime_type).
- **Schema**:
  ```json
  {
    "summary": "string",
    "sentiment": "positive" | "mixed" | "negative",
    "confidence": number
  }
  ```

---

# Frontend Logic

Step 1
User enters IMDb ID.

Step 2
Frontend calls API:

POST /api/insights

Step 3
Show loading animation.

Step 4
Render movie card + insights.

---

# Validation Logic

Rules

- Input required
- Must match regex

Pattern

^tt\d+$

---

# Error Handling

Cases handled

Invalid ID

Movie not found

Review scraping failure

AI processing error

---

# Testing Plan

Unit Tests

IMDb ID validation

API response format

Integration Tests

Full API request flow

End-to-End Tests

User input → result displayed

---

# Deployment Steps

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

Environment Variables

OMDB_API_KEY

AI_API_KEY

---

# Known Limitations

Review scraping may fail for some movies.

AI results depend on available reviews.

Rate limits may apply.

---

# Future Improvements

Movie search by title

Multiple AI models

Review sentiment charts

User accounts

Recommendation system