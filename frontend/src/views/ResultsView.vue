<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import { teacherLectures } from '../data/teacherLectures'
import { comments, distribution } from '../data/results'

const route = useRoute()
const lecture = computed(() => teacherLectures.find((l) => l.id === Number(route.params.id)))

const stars = [5, 4, 3, 2, 1]

const total = computed(() => stars.reduce((sum, n) => sum + (distribution[n] ?? 0), 0))

const average = computed(() => {
  if (total.value === 0) return '0.0'
  const points = stars.reduce((sum, n) => sum + n * (distribution[n] ?? 0), 0)
  return (points / total.value).toFixed(1)
})

function percent(n: number) {
  if (total.value === 0) return 0
  return Math.round(((distribution[n] ?? 0) / total.value) * 100)
}
</script>

<template>
  <AppNav role="teacher" name="Prof. Sarah Jenkins" />
  <main class="page">
    <RouterLink to="/teacher/lectures" class="back">← Back to My Lectures</RouterLink>

    <p v-if="!lecture" class="empty">Lecture not found.</p>

    <template v-else>
      <h1>{{ lecture.title }}</h1>

      <section class="stats">
        <div class="stat">
          <span class="label">Average rating</span>
          <p><strong class="big">{{ average }}</strong> / 5</p>
        </div>
        <div class="stat">
          <span class="label">Total feedbacks</span>
          <p><strong class="big">{{ total }}</strong></p>
        </div>
      </section>

      <section class="panel">
        <h2>Rating Distribution</h2>
        <div v-for="n in stars" :key="n" class="bar-row">
          <span class="name">{{ n }} ★</span>
          <div class="track"><div class="fill" :style="{ width: percent(n) + '%' }"></div></div>
          <span class="num">{{ percent(n) }}% ({{ distribution[n] ?? 0 }})</span>
        </div>
      </section>

      <section>
        <h2>Anonymous Comments <span class="count">{{ comments.length }}</span></h2>
        <article v-for="c in comments" :key="c.id" class="comment">
          <div class="meta">
            <span class="stars">{{ '★'.repeat(c.stars) }}{{ '☆'.repeat(5 - c.stars) }}</span>
            <span class="anon">Anonymous Student</span>
            <span class="date">{{ c.date }}</span>
          </div>
          <p>{{ c.text }}</p>
        </article>
      </section>
    </template>
  </main>
</template>

<style scoped>
.page { max-width: 900px; margin: 0 auto; padding: 24px; }
.back { color: #374151; text-decoration: none; font-size: 14px; }
.empty { margin-top: 24px; color: #6b7280; }
h1 { font-size: 32px; margin: 16px 0 24px; }
h2 { font-size: 20px; margin: 0 0 16px; }
.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px; }
.stat { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 20px; }
.label { font-size: 12px; text-transform: uppercase; color: #6b7280; }
.stat p { margin: 8px 0 0; color: #6b7280; }
.big { font-size: 40px; color: #111827; }
.panel { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 20px; margin-bottom: 32px; }
.bar-row { display: grid; grid-template-columns: 60px 1fr 110px; align-items: center; gap: 12px; margin-bottom: 10px; }
.track { background: #e5e7eb; border-radius: 999px; height: 10px; overflow: hidden; }
.fill { background: #f59e0b; height: 100%; }
.num { text-align: right; font-size: 14px; color: #374151; }
.count { background: #eff6ff; color: #1d4ed8; font-size: 12px; padding: 2px 10px; border-radius: 999px; vertical-align: middle; }
.comment { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 18px; margin-bottom: 14px; }
.meta { display: flex; gap: 12px; align-items: center; font-size: 13px; }
.stars { color: #f59e0b; }
.anon { background: #f3f4f6; padding: 2px 10px; border-radius: 6px; }
.date { margin-left: auto; color: #6b7280; }
.comment p { margin: 12px 0 0; }
</style>
