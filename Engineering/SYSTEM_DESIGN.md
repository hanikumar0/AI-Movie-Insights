# System Design Document

## Project
AI Movie Insight Builder

---

# System Architecture Overview

The system follows a simple full-stack architecture using Next.js.

Components:

Frontend (Next.js React UI)
Backend API (Next.js API Routes)
External APIs (Movie Data + AI Model)

User → Frontend → Backend API → External APIs → Response → UI

---

# High Level Architecture

The system is built on **Next.js 14**, utilizing a **Serverless-First** approach.

- **Client Layer**: React components handling user interactions and state management (Zustand/React Content).
- **Service Layer (Next.js Routes)**: Secure API routes that act as an orchestrator for external data.
- **Provider Layer**: Interface with OMDb (Metadata), rapidAPI (Reviews), and LLMs (Sentiment).

---

# Data Flow

Step 1
User enters IMDb ID.

Step 2
Frontend sends request to:

POST /api/insights

Step 3
Backend validates input.

Step 4
Backend fetches movie metadata from OMDb API.

Step 5
Backend retrieves audience reviews.

Step 6
Reviews are sent to AI model.

Step 7
AI returns sentiment summary.

Step 8
Backend returns final structured response.

Step 9
Frontend renders results.

---

# API Design

## Endpoint

POST /api/insights

### Request

{
  "imdbId": "tt0133093"
}

---

### Response

{
  "title": "The Matrix",
  "poster": "url",
  "year": "1999",
  "rating": "8.7",
  "plot": "A hacker discovers reality is a simulation.",
  "cast": ["Keanu Reeves", "Laurence Fishburne"],
  "aiInsights": {
      "summary": "Audiences praise the action and story.",
      "sentiment": "positive",
      "confidence": 0.91
  }
}

---

# Frontend Components

HomePage
MovieInput
LoadingState
MovieCard
CastList
PlotSection
SentimentInsights
ErrorState

---

# Component & Module Layout

## Backend Modules (lib/api/)

**1. `omdb.ts`**
- Fetches title, year, poster, and basic plot.
- Transforms OMDb response into a standard `Movie` object.

**2. `reviews.ts`**
- Aggregates text-based reviews from multiple providers.
- Sanitizes and truncates text if it exceeds AI context limits.

**3. `ai.ts`**
- Orchestrates the LLM prompt.
- Parses and validates the structured AI response.

## Frontend UI (components/)

**1. `MovieInput`**
- Handles ID entry with client-side validation.
- Triggers the fetching state.

**2. `Dashboard`**
- Displays `MovieCard` and `SentimentInsights` side-by-side.
- Handles empty/error states gracefully.

---

# Error Handling Strategy

Invalid IMDb ID → return 400

Movie not found → return 404

API failure → return partial results

AI failure → show "AI insights unavailable"

---

# Security Considerations

- API keys stored in environment variables
- No sensitive keys exposed to frontend
- Input validation
- Rate limiting (future improvement)

---

# Deployment Architecture

Hosting Platform:
Vercel

CI/CD:
GitHub → Vercel Auto Deploy

Environment Variables:

OMDB_API_KEY
AI_API_KEY

---

# Scalability Considerations

Future improvements:

- Redis caching for movie data
- Queue-based AI processing
- CDN for images
- Rate limiting

---

# Performance Optimizations

Caching repeated movie requests

Lazy loading images

Skeleton loaders

Debounced input validation