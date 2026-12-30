# NeuroBridge Adventures

A side project exploring how game mechanics can make social skill-building more accessible for introverts and neurodiverse individuals.

> **Side project context:** A product-concept prototype I built in May 2025, outside my data work, to test whether gamification could lower the barrier for people who find social situations anxiety-inducing. I used Lovable to get a clickable UI quickly; the concept, game logic (dialogue trees, scoring mechanics) and content are mine.

## The Idea

Most social skills apps feel clinical — they're basically flashcards. NeuroBridge frames the same learning as low-stakes narrative games:

- **Café Conversations** — Navigate a coffee shop interaction, choosing how to respond to escalating social cues. A social meter tracks how well the conversation is going.
- **Interview Quest** — Practice common interview scenarios with branching dialogue, building confidence through repetition rather than pressure.

The premise: if you can practice conversation in a game where failure has no consequences, the skill transfer to real life is easier.

## Stack

- **Framework:** React + TypeScript + Vite
- **UI:** shadcn/ui + Tailwind CSS
- **Routing:** React Router
- **Prototyping:** Lovable (UI scaffold)

## Status

Early prototype. Current games are playable but limited — dialogue trees are hardcoded, user progress is in-memory only (resets on refresh), and several planned games ("Budget Buddies", "Calm Quest") are stubs.

What works:
- Café Conversations full playthrough with social meter
- Interview Quest basic flow
- Dashboard showing static progress snapshot

What's next (if I return to this):
- Persist progress to localStorage or a backend
- Implement the remaining game modules
- Add accessibility features (screen reader support, reduced motion)

## Running Locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Why I Built This

Analytics and BI is my day job and what I'm most serious about professionally. But I find it useful to occasionally build something completely outside that domain. It keeps product thinking sharp and reminds me what it's like to be the user, not the person reading the dashboard.
