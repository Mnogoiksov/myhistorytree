# My History Tree

A multilingual genealogy and family-memory web application. It combines family relationship graphs, relative lists, profiles and shared family information.

## Features documented in the local application

- Interactive family tree with generation grouping, connection types, zoom and navigation.
- Relative records and relationship labels, including extended and adoptive relationships.
- Multilingual onboarding, account access and invitation workflows.
- Family albums, diaries, events, maps, questionnaires and messaging.
- Next.js frontend with NestJS API, Prisma, PostgreSQL and Socket.IO.

## Application screenshots

Captured from an isolated copy of the original frontend using a fictional family of seven people. API responses and session state were simulated; external requests and write operations were blocked. The demo did not access real family records, photos, accounts or the production database.

### Family graph
![Family graph](screenshots/03-family-tree.png)

### Relatives
![Relatives](screenshots/02-relatives.png)

### Language selection
![Language selection](screenshots/00-language-selection.png)

### Sign-in interface
![Sign-in](screenshots/01-login.png)

### Family diary and visibility controls

![Family diary and visibility controls](screenshots/04-family-diary.png)

Three fictional text entries illustrate the visibility settings. No real diary data or access-control changes were made.

### Family albums

![Family albums](screenshots/05-family-albums.png)

Fictional album names with empty media collections; no personal photos are included.

## Architecture

```mermaid
flowchart LR
    A[Next.js multilingual UI] --> B[NestJS API]
    B --> C[Prisma]
    C --> D[(PostgreSQL)]
    B --> E[Relationship graph]
    B --> F[Media and communication services]
```

## Selected source

[Relationship labels](samples/relationships.ts) is an original frontend utility for displaying kinship terminology, including generation distance and gender-specific labels.

## Scope

Technical portfolio showcase. The complete application, real family information, media archives, account credentials and infrastructure configuration are excluded. Authentication, messaging and media processing were not exercised against a live backend.
