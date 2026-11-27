# REVIEW – Check 2 (Frontend)

I reviewed every component and store. Each entry says what it does, where its data comes from, and what I checked.

## App shell and routing

### App.vue
Only renders `<RouterView />`. Each page includes `AppNav` itself, because the Login, Register and 404 pages have no navigation bar.

### router/index.ts
Uses `createWebHistory`. Routes: `/` (redirect to `/login`), `/login`, `/register`, `/lectures`, `/lectures/:id/rate` (param route), `/teacher/lectures`, `/teacher/lectures/:id/results` (param route), and a catch-all `/:pathMatch(.*)*` named `not-found` (404). Tested in `router.spec.ts`.

### components/AppNav.vue
Props: `role` (`student` or `teacher`) and `name`. Shows the links for that role, a role badge and a Logout link to `/login`. Has no data of its own.

## Pages (views)

### LoginView.vue
Static form with email and password. Links to Register. No store, because real authentication starts in Check 5.

### RegisterView.vue
Form with name, email, password and role cards, bound with `v-model`. Validation message: "Password must have at least 6 characters". Tested in `RegisterView.spec.ts`.

### LecturesView.vue (student)
Reads lectures from `useLecturesStore` and feedback from `useFeedbackStore`. Search filters by title or teacher. A lecture shows a "Rated" badge when `hasRated(lectureId, studentId)` is true. This is the page where the cross-page change from the Rate page becomes visible.

### RateView.vue (student)
Route param `:id`. Form: star rating plus comment (max 600 characters). Messages: "Please choose a rating" and "You already rated this lecture". Saves with `feedbackStore.add`, then goes back to `/lectures`, where the badge has changed without a reload. Tested in `RateView.spec.ts`.

### MyLecturesView.vue (teacher)
Shows only lectures of the current teacher (`teacherId`), with average and total from `feedbackStore.stats`. Add and edit use a modal form with the message "Title is required". Delete uses a confirmation modal and also removes the feedback of that lecture (`removeForLecture`). Tested in `MyLecturesView.spec.ts`.

### ResultsView.vue (teacher)
Route param `:id`. Shows average, total, a star distribution (`.bar-row`) and anonymous comments (no student name is shown). All values come from `feedbackStore.stats` and `forLecture`. Tested in `ResultsView.spec.ts`.

### NotFoundView.vue
404 page with a link back to `/lectures`. Shown for every unknown path.

## Stores and data

### stores/lectures.ts (`useLecturesStore`)
Holds `lectures`, copied from `mock/lectures.ts` (each object is copied, so the mock file is never changed). Actions: `byId`, `add`, `rename`, `remove`.

### stores/feedback.ts (`useFeedbackStore`)
Holds `items`, copied from `mock/feedback.ts`. Actions: `forLecture`, `hasRated`, `add` (returns `false` if the student already rated), `stats` (total, average, distribution), `removeForLecture`. The "one rating per student per lecture" rule is tested in `feedbackStore.spec.ts`.

### mock/*.ts and types.ts
`mock/lectures.ts`, `mock/feedback.ts`, `mock/users.ts` hold the fake data. `types.ts` defines `Lecture` and `Feedback`. No component has a hard-coded list. In Check 4 the stores will call the API instead of reading the mock files.

## Known limits
- The data is in memory, so a browser reload resets it.
- There is no real login yet, `CURRENT_STUDENT` and `CURRENT_TEACHER` are fixed in `mock/users.ts`.