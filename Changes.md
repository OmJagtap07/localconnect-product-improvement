# LocalConnect Product Improvement

## Overview
This document outlines the evaluation and improvement process for the LocalConnect application. The objective of this project was to analyze existing features, remove those that do not align with a neighborhood community platform, and introduce new features that better encourage local interaction and collaboration.

## Existing Features Evaluated
When analyzing the initial codebase, the following features were identified:
1. **Posts**: A feed for neighbors to share general updates.
2. **Issues**: A system for reporting and tracking local problems (e.g., potholes, noise).
3. **Tasks**: A productivity-oriented feature for assigning to-do items to specific individuals and tracking their completion status.
4. **Leaderboard**: A points-based ranking system, which added a gamification aspect seemingly tied to tasks and activity metrics.
5. **Dashboard Metrics**: A summary page that heavily emphasized "Tasks Completed" and an "Activity Score."

## Irrelevant Features Removed
The **Tasks** and **Leaderboard** features did not align with the core purpose of the platform.

**Reasoning:**
- The **Tasks** feature resembled a workplace project management tool (like Jira or Asana). In a neighborhood setting, people do not typically "assign" mandatory tasks to each other in this structured, top-down manner.
- The **Leaderboard** system added unnecessary complexity and gamification that could create a competitive environment rather than a cooperative one. Neighborhood platforms should foster organic interaction, not focus on accumulating productivity "scores."

**Changes Made:**
- Deleted `Tasks.jsx` and `Leaderboard.jsx` from the frontend pages.
- Deleted `TaskCard.jsx`.
- Removed `Task` model from `schema.prisma`.
- Removed task and metric-score related endpoints and controllers (`server/routes/tasks.js`, `server/controllers/tasks.js`).
- Adjusted the `Dashboard` to no longer display task metrics or activity scores.

## New Features Implemented
To better support community interaction, two new features were introduced:

### 1. Community Events
- **Description:** A dedicated space for residents to organize, share, and discover local events such as block parties, neighborhood watch meetings, or community cleanups.
- **Implementation:** Added an `Event` model in the database (with title, description, date, location). Created backend endpoints for event creation and retrieval. Implemented an `Events` page on the frontend where users can view upcoming events via `EventCard` components and submit new events.

### 2. Shared Resources
- **Description:** A neighborhood marketplace and resource-sharing feature. Residents can list items they are willing to lend, borrow, give away, or sell (e.g., "Need a ladder," "Offering my lawnmower").
- **Implementation:** Added a `Resource` model in the database (with title, description, contact info, and availability status). Provided API routes to manage these resources. Built a `Resources` page enabling users to offer a resource and toggle its availability using a `ResourceCard` component.

## How These Changes Improve the Product
By removing workplace productivity tools, the platform's user experience is now purely focused on community building. The addition of **Community Events** encourages real-world socializing and coordination, while **Shared Resources** promotes mutual aid and trust among neighbors. The app now accurately reflects the cooperative spirit intended for a local neighborhood platform.

## Deployment Links
- **Frontend Deployment Link:** [Frontend URL will be added here]
- **Backend Deployment Link:** [Backend URL will be added here]
