<script setup lang="ts">
import { computed, ref } from 'vue'
import AppNav from '../components/AppNav.vue'

interface Lecture {
  id: number
  title: string
  teacher: string
  category: string
  term: string
  rated: boolean
}

// fake data for Check 1: it will be replaced by the API later
const lectures: Lecture[] = [
  { id: 1, title: 'CS106A: Programming Methodology', teacher: 'Prof. Mehran Sahami', category: 'Computer Science', term: 'Fall 2024', rated: false },
  { id: 2, title: 'MATH 51: Linear Algebra & Multivariable Calculus', teacher: 'Dr. Robert Harrison', category: 'Mathematics', term: 'Fall 2024', rated: true },
  { id: 3, title: 'PHYS 41: Mechanics & Special Relativity', teacher: 'Prof. Leonard Susskind', category: 'Physics', term: 'Fall 2024', rated: false },
  { id: 4, title: 'CS107: Computer Organization & Systems', teacher: 'Dr. Cynthia Lee', category: 'Computer Science', term: 'Fall 2024', rated: false },
  { id: 5, title: 'STATS 116: Theory of Probability', teacher: 'Prof. Susan Holmes', category: 'Mathematics', term: 'Fall 2024', rated: true },
  { id: 6, title: 'ENGR 14: Applied Mechanics', teacher: 'Prof. Brad Osgood', category: 'Engineering', term: 'Fall 2024', rated: false },
]

const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return lectures.filter(
    (l) => l.title.toLowerCase().includes(q) || l.teacher.toLowerCase().includes(q),
  )
})
</script>

<template>
  <AppNav role="student" name="Alex Rivera" />
  <main class="page">
    <h1>Available Lectures</h1>
    <p class="sub">Explore your lectures and give anonymous feedback to improve instruction.</p>

    <input v-model="query" type="search" placeholder="Search by lecture title or teacher name..." />

    <p v-if="filtered.length === 0" class="empty">No lectures found.</p>

    <div class="grid">
      <article v-for="l in filtered" :key="l.id" class="card">
        <div class="top">
          <span class="tag">{{ l.category }}</span>
          <span class="term">{{ l.term }}</span>
        </div>
        <h2>{{ l.title }}</h2>
        <p class="teacher">{{ l.teacher }}</p>
        <div class="bottom">
          <span v-if="l.rated" class="rated">✓ Rated</span>
          <RouterLink v-else :to="`/lectures/${l.id}/rate`" class="btn">Rate →</RouterLink>
        </div>
      </article>
    </div>
  </main>
</template>

<style scoped>
.page { max-width: 1100px; margin: 0 auto; padding: 32px 24px; }
h1 { margin: 0; font-size: 32px; }
.sub { color: #6b7280; margin: 8px 0 24px; }
input[type='search'] { width: 100%; box-sizing: border-box; padding: 12px 14px; border: 1px solid #d1d5db; border-radius: 10px; margin-bottom: 24px; }
.empty { color: #6b7280; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
.card { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 20px; display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; font-size: 12px; }
.tag { background: #eff6ff; color: #1d4ed8; padding: 2px 10px; border-radius: 999px; }
.term { color: #6b7280; }
h2 { font-size: 18px; margin: 14px 0 8px; }
.teacher { color: #374151; margin: 0 0 20px; }
.bottom { margin-top: auto; padding-top: 14px; border-top: 1px solid #f3f4f6; display: flex; justify-content: flex-end; }
.btn { background: #2563eb; color: #fff; text-decoration: none; padding: 8px 16px; border-radius: 8px; font-weight: 600; }
.rated { background: #ecfdf5; color: #047857; padding: 6px 14px; border-radius: 8px; border: 1px solid #a7f3d0; font-weight: 600; }
</style>
