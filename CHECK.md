# Check 1
Tag: check-1   Commit: <hash>

## Done (copy the checklist, tick what works)
- [ ] docs/SPEC.md: 6-10 user stories with acceptance criteria, at least 2 roles
- [ ] Wireframes for the main screens in docs/wireframes/
- [ ] frontend/ runs with npm run dev from a fresh clone
- [ ] First static screens built from the spec (no real data yet)
- [x] AI_LOG.md and DECISIONS.md have real entries
- [ ] Small commits with meaningful messages, tag check-1 pushed

## AI use this period (2-3 main AI_LOG entries)
- Choosing a project domain
- UI design prompts for Google Stitch
- Project setup in WebStorm

## One decision I made and why
I chose Course feedback because it has only 3 tables and 2 roles, so I can finish it and explain every part of my code.

## What I would show if asked to explain one thing
<for example: how the router maps a URL to a page>

# Check 2
Tag: check-2   Commit: see the tag

## Done (copy the checklist, tick what works)
- [x] At least 3 pages through Vue Router, one param route (/lectures/:id/rate) and a 404 page
- [x] One Pinia store per main entity (lectures, feedback), loaded from src/mock/, no hard-coded lists in components
- [x] An action changes data on one page and the change is visible on another page without reload (rate a lecture, then see "Rated" on /lectures)
- [x] Form with v-model and validation messages from the acceptance criteria (Register, Rate, My Lectures)
- [x] npm run build in frontend/ passes with no type errors
- [x] docs/REVIEW.md covers every component; AI_LOG.md and DECISIONS.md have entries since check 1
- [x] Small commits with meaningful messages, tag check-2 pushed, CHECK.md filled

## AI use this period (2-3 main AI_LOG entries)
- Pinia stores for lectures and feedback
- Teacher pages, 404 page and REVIEW.md

## One decision I made and why
Stores copy each mock object, so changing data in a page never changes the mock file or the other tests.

## What I would show if asked to explain one thing
How rating a lecture on /lectures/:id/rate calls feedbackStore.add, and why LecturesView shows the "Rated" badge without a reload (both pages read the same store).