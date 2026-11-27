<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import { useLecturesStore } from '../stores/lectures'
import { useFeedbackStore } from '../stores/feedback'
import { CURRENT_STUDENT } from '../mock/users'

const route = useRoute()
const router = useRouter()
const lecturesStore = useLecturesStore()
const feedbackStore = useFeedbackStore()
const lecture = computed(() => lecturesStore.byId(Number(route.params.id)))

const MAX = 600
const rating = ref(0)
const comment = ref('')
const error = ref('')

function onSubmit() {
  error.value = ''
  if (rating.value === 0) {
    error.value = 'Please choose a rating'
    return
  }
  if (!lecture.value) return
  const saved = feedbackStore.add(lecture.value.id, CURRENT_STUDENT.id, rating.value, comment.value.trim())
  if (!saved) {
    error.value = 'You already rated this lecture'
    return
  }
  router.push('/lectures')
}
</script>

<template>
  <AppNav role="student" name="Alex Rivera" />
  <main class="page">
    <RouterLink to="/lectures" class="back">← Back to Lectures</RouterLink>

    <p v-if="!lecture" class="empty">Lecture not found.</p>

    <form v-else class="card" @submit.prevent="onSubmit">
      <span class="tag">{{ lecture.category }} · {{ lecture.term }}</span>
      <h1>{{ lecture.title }}</h1>
      <p class="teacher">{{ lecture.teacher }}</p>

      <div class="row">
        <h2>Overall Rating</h2>
        <span v-if="rating > 0" class="score">{{ rating }} / 5</span>
      </div>
      <div class="stars">
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          class="star"
          :class="{ filled: n <= rating }"
          :aria-label="`${n} stars`"
          @click="rating = n"
        >
          ★
        </button>
      </div>

      <div class="row">
        <h2>Written Feedback</h2>
        <span class="count">{{ comment.length }} / {{ MAX }}</span>
      </div>
      <textarea
        v-model="comment"
        :maxlength="MAX"
        rows="5"
        placeholder="What went well and what could be improved? (optional)"
      />

      <p class="notice">Your feedback is anonymous. Your identity will never be shown to teachers.</p>
      <p v-if="error" class="error">{{ error }}</p>

      <div class="actions">
        <RouterLink to="/lectures" class="cancel">Cancel</RouterLink>
        <button type="submit" class="submit">Submit Feedback</button>
      </div>
    </form>
  </main>
</template>

<style scoped>
.page { max-width: 680px; margin: 0 auto; padding: 24px; }
.back { color: #374151; text-decoration: none; font-size: 14px; }
.empty { margin-top: 24px; color: #6b7280; }
.card { background: #fff; border: 1px solid #e5e7eb; border-radius: 16px; padding: 32px; margin-top: 16px; }
.tag { background: #eff6ff; color: #1d4ed8; padding: 2px 10px; border-radius: 999px; font-size: 12px; }
h1 { font-size: 24px; margin: 12px 0 4px; }
.teacher { color: #6b7280; margin: 0 0 24px; padding-bottom: 24px; border-bottom: 1px solid #e5e7eb; }
.row { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; }
h2 { font-size: 18px; margin: 0; }
.score { background: #fffbeb; color: #b45309; border: 1px solid #fde68a; padding: 2px 10px; border-radius: 8px; font-size: 13px; font-weight: 600; }
.count { color: #6b7280; font-size: 13px; }
.stars { display: flex; gap: 8px; margin: 12px 0 8px; }
.star { background: none; border: 0; font-size: 40px; color: #d1d5db; cursor: pointer; line-height: 1; }
.star.filled { color: #fbbf24; }
textarea { width: 100%; box-sizing: border-box; margin-top: 12px; padding: 12px; border: 1px solid #d1d5db; border-radius: 10px; font-family: inherit; resize: vertical; }
.notice { background: #eff6ff; border: 1px solid #bfdbfe; padding: 12px 14px; border-radius: 10px; font-size: 14px; margin: 20px 0; }
.error { color: #dc2626; font-size: 14px; margin: 0 0 12px; }
.actions { display: flex; justify-content: flex-end; gap: 12px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
.cancel { border: 1px solid #d1d5db; border-radius: 8px; padding: 10px 18px; color: #111827; text-decoration: none; font-weight: 600; }
.submit { background: #2563eb; color: #fff; border: 0; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; }
</style>
