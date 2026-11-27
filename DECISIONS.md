# Decisions

One line per real design choice.

- 2026-11-08: Domain is Course feedback, because it is small (3 tables, 2 roles) and I can finish it.
- 2026-11-08: Vue Router for page navigation, because the app has several pages (login, lectures, results).
- 2026-11-08: Pinia for shared state (later in Check 5 also the logged-in user and token).
- 2026-11-08: Vitest for component tests, because the guideline requires it.
- 2026-11-08: One repository with `frontend/` and `backend/` folders, as the guideline requires.
- 2026-11-08: Unique pair (lectureId, studentId) on Feedback, so a student can rate a lecture only once.
- 2026-11-08: Anonymous feedback means the results API never returns `studentId`.
- 2026-11-27: One Pinia setup-store per entity (lectures, feedback), so the Rate page and the Lectures page share the same data.
- 2026-11-27: Stores copy each mock object (`map(x => ({ ...x }))`), so editing in a page never changes the mock file or other tests.
- 2026-11-28: The 404 route is the last route with `/:pathMatch(.*)*`, so every known route is matched first.
- 2026-11-28: Deleting a lecture also deletes its feedback, so the results never show feedback of a missing lecture.