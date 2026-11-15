# AI Log

One entry per meaningful AI use.

## 2026-11-08 · Choosing a project domain
Tool: Claude
Asked: which domain in the project guideline is the smallest and easiest for me
Kept: Course feedback, because it has only 3 tables and mostly simple CRUD
Rejected: Restaurant orders, because it has 3 roles and a changing queue, which is too big for me
Checked by: read the domain table in the PDF and compared the roles and tables myself

## 2026-11-08 · UI design prompts for Google Stitch
Tool: Claude
Asked: write prompts to generate the screens for Course feedback on a laptop
Kept: the style prompt and the 6 screens (login, register, lectures, rate, my lectures, results)
Rejected: the "7 screens" wording, because there are only 6, so I changed it
Checked by: compared the generated screens with the roles and features in my spec

## 2026-11-08 · Project setup in WebStorm
Tool: Claude
Asked: how to create the Vue project and what options to choose
Kept: TypeScript, Router, Pinia, Vitest, Linter, Prettier; no JSX and no end-to-end tests
Rejected: nothing yet
Checked by: ran `npm install` and `npm run dev`, and the Vue welcome page opened

## 2026-11-15 · Login and Register views
Tool: Claude
Asked: write static Vue login and register pages from my Evalua wireframes, plus a Vitest test
Kept: the form fields, role cards, 6-character password check, and the test
Rejected: Honor Code checkbox, SSO button and Remember me, because they are not in my SPEC
Checked by: opened /login and /register, tested a short password, the role switch and the links; ran npm run test:unit and it passed

## 2026-11-15 · Lectures view
Tool: Claude
Asked: write a static lectures page and a shared navigation bar from my Evalua wireframe
Kept: lecture cards, search, Rated badge, nav bar with role badge and Logout
Rejected: progress box, filter buttons, due dates and notification bell, because they are not in my SPEC
Checked by: opened /lectures, searched "math", and ran npm run test:unit

## 2026-11-16 · Rate view
Tool: Claude
Asked: write a static rating page from my Evalua wireframe and share the fake lecture data
Kept: 5-star selector, comment box with counter, anonymous notice, rating required
Rejected: "Very Good" label, lecture number and evaluation window text, because they are not in my SPEC
Checked by: opened /lectures/1/rate, tested no rating, 4 stars and Submit; ran npm run test:unit

## 2026-11-16 · My Lectures view
Tool: Claude
Asked: write a static teacher page with a lectures table and add/edit/delete from my Evalua wireframe
Kept: table with average rating and feedback count, add/edit form, delete confirmation
Rejected: stats cards, Semester/Term field and pagination, because they are not in my SPEC
Checked by: opened /teacher/lectures, tested empty title, add, edit and delete; ran npm run test:unit

## 2026-11-16 · Results view
Tool: Claude
Asked: write a static results page from my Evalua wireframe
Kept: average rating, total feedbacks, star distribution bars, anonymous comment list
Rejected: Export CSV/PDF, "would recommend" card, comment tags and highlights, because they are not in my SPEC
Checked by: opened /teacher/lectures/1/results, confirmed no student name is shown; ran npm run test:unit