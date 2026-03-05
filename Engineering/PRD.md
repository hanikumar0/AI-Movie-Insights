# Product Requirement Document (PRD)

## Product Name
AI Movie Insight Builder

## Overview
AI Movie Insight Builder is a web application that allows users to enter an IMDb Movie ID and instantly receive detailed movie information along with AI-generated insights based on audience sentiment.

The application retrieves movie metadata, audience reviews, and uses AI to summarize public sentiment about the movie.

The goal is to help users quickly understand how audiences feel about a movie without reading hundreds of reviews.

---

# Problem Statement
Movie platforms like IMDb contain thousands of audience reviews. Reading all reviews to understand general audience sentiment is time consuming.

Users need a quick and reliable way to understand:

- What people think about the movie
- Whether audience sentiment is positive, mixed, or negative
- Key themes mentioned in reviews

---

# Objectives
Build a web tool where users can:

1. Enter an IMDb movie ID
2. Retrieve movie metadata
3. Retrieve audience reviews
4. Generate AI-based sentiment insights
5. Display results in a clean and responsive interface

---

# Target Users

Primary Users
- Movie enthusiasts
- Film researchers
- Casual viewers deciding what to watch

Secondary Users
- Developers exploring AI summarization
- Content analysts

---

# User Flow

User Journey:

1. User opens the website
2. User enters IMDb ID (example: tt0133093)
3. User clicks "Generate Insights"
4. System fetches movie details
5. System retrieves audience reviews
6. AI processes review sentiment
7. Results are displayed

---

# Core Features

## 1. Movie Input
User enters IMDb ID.

Example:
tt0133093 (The Matrix)

Validation:
- Must start with "tt"
- Must contain numbers

---

## 2. Movie Metadata Retrieval
The system fetches:

- Movie title
- Poster
- Release year
- Rating
- Plot summary
- Cast list

---

## 3. Audience Review Retrieval
The system retrieves audience reviews from available sources.

Purpose:
Provide raw data for AI analysis.

---

## 4. AI Sentiment Analysis
AI processes reviews and produces:

- Audience sentiment summary
- Key themes
- Overall sentiment classification

Possible classifications:

Positive  
Mixed  
Negative

---

## 5. Insight Dashboard
Results displayed include:

Movie Poster  
Movie Title  
Release Year  
IMDb Rating  
Cast List  
Plot Summary  
AI Sentiment Summary  
Overall Sentiment Badge

---

# Non Functional Requirements

## Performance
Results should load within 3–5 seconds.

## Reliability
Graceful error handling if APIs fail.

## Responsiveness
Application must work on:

Desktop  
Tablet  
Mobile

---

# Success Metrics

The project will be considered successful if:

- Users can fetch movie insights successfully
- Sentiment classification works reliably
- Application runs smoothly on deployment

---

# Future Improvements

- Movie search by name
- Review filtering
- Multiple sentiment graphs
- Actor analysis
- Recommendation engine