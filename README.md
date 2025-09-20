# CivicMap (MVP)
Nonpartisan, citation-first political literacy app.

## Mission
Provide grounded, citation-rich summaries of U.S. policies, bills, votes, crime metrics, funding data, and politician positions.

## Core Principles
- **No sources → no claim**: Every assertion is backed by retrievable, timestamped sources
- **Neutral tone**: No persuasion, endorsements, or voting advice
- **Show staleness**: Include as_of dates for time-sensitive metrics
- **Mark contradictions**: When credible sources disagree, show both and label as "contested"

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Fill in your API keys
```

3. Set up the database:
```bash
npm run db:push
npm run db:seed
```

4. Start the development server:
```bash
npm run dev
```

## ETL (Extract, Transform, Load)

Run all ETL processes:
```bash
npm run etl:all
```

Watch for changes and re-run ETL:
```bash
npm run etl:watch
```

## API Endpoints

- `GET /api/members` - Get congressional members
- `GET /api/bills` - Get bills
- `GET /api/votes` - Get roll call votes
- `GET /api/funding` - Get contribution data
- `GET /api/crime` - Get crime metrics
- `POST /api/search` - Search with RAG
- `POST /api/debate` - Run AI debate

## Features

### Congressional Map (`/map`)
- View members by state and chamber
- Committee assignments
- Voting records

### Bill Tracker (`/bill/[id]`)
- Bill timeline and status
- Vote information
- "Ask why" analysis

### Debate Simulator (`/debate`)
- AI-powered debates between political personas
- Source-backed claims
- Neutral summaries

## Data Sources (MVP)
- Congress.gov / ProPublica (bills, actions, rolls)
- FEC (OpenFEC) - campaign finance
- Voteview (DW-NOMINATE) - ideology scores
- FBI CDE/NIBRS - crime data
- CDC WISQARS - mortality data

## Tech Stack
- Next.js 15 with TypeScript
- Prisma with PostgreSQL
- pgvector for embeddings
- OpenAI for LLM integration
- Tailwind CSS for styling