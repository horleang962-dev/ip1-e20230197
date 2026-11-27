<script setup lang="ts">
import { computed, ref } from 'vue'
import AppNav from '../components/AppNav.vue'
import { useLecturesStore } from '../stores/lectures'
import { useFeedbackStore } from '../stores/feedback'
import { CURRENT_TEACHER } from '../mock/users'
import type { Lecture } from '../types'

const lecturesStore = useLecturesStore()
const feedbackStore = useFeedbackStore()

const myLectures = computed(() =>
  lecturesStore.lectures
    .filter((l) => l.teacherId === CURRENT_TEACHER.id)
    .map((l) => ({ ...l, ...feedbackStore.stats(l.id) })),
)

const showForm = ref(false)
const editingId = ref<number | null>(null)
const title = ref('')
const formError = ref('')
const deleteTarget = ref<Lecture | null>(null)

function openAdd() {
  editingId.value = null
  title.value = ''
  formError.value = ''
  showForm.value = true
}

function openEdit(l: Lecture) {
  editingId.value = l.id
  title.value = l.title
  formError.value = ''
  showForm.value = true
}

function save() {
  const t = title.value.trim()
  if (!t) {
    formError.value = 'Title is required'
    return
  }
  if (editingId.value !== null) {
    lecturesStore.rename(editingId.value, t)
  } else {
    lecturesStore.add(t, CURRENT_TEACHER.id, CURRENT_TEACHER.name)
  }
  showForm.value = false
}

function confirmDelete() {
  if (deleteTarget.value) {
    lecturesStore.remove(deleteTarget.value.id)
    feedbackStore.removeForLecture(deleteTarget.value.id)
  }
  deleteTarget.value = null
}
</script>

<template>
  <AppNav role="teacher" :name="CURRENT_TEACHER.name" />
  <main class="page">
    <div class="head">
      <div>
        <h1>My Lectures</h1>
        <p class="sub">Manage your lectures and see student feedback.</p>
      </div>
      <button class="add-btn" type="button" @click="openAdd">+ Add lecture</button>
    </div>

    <table>
      <thead>
      <tr>
        <th>Title</th>
        <th>Average rating</th>
        <th>Feedbacks</th>
        <th class="right">Actions</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="l in myLectures" :key="l.id">
        <td class="title">{{ l.title }}</td>
        <td>
          <span v-if="l.total === 0" class="muted">No ratings yet</span>
          <span v-else><span class="star">★</span> {{ l.average.toFixed(1) }}</span>
        </td>
        <td>{{ l.total }}</td>
        <td class="right actions">
          <RouterLink :to="`/teacher/lectures/${l.id}/results`">View</RouterLink>
          <button type="button" @click="openEdit(l)">Edit</button>
          <button type="button" class="danger" @click="deleteTarget = l">Delete</button>
        </td>
      </tr>
      </tbody>
    </table>

    <div v-if="showForm" class="backdrop">
      <div class="modal">
        <h2>{{ editingId === null ? 'Add New Lecture' : 'Edit Lecture' }}</h2>
        <form @submit.prevent="save">
          <label>
            Lecture Title
            <input v-model="title" type="text" placeholder="CS161: Design and Analysis of Algorithms" />
          </label>
          <p v-if="formError" class="error">{{ formError }}</p>
          <div class="buttons">
            <button type="button" class="cancel" @click="showForm = false">Cancel</button>
            <button type="submit" class="save">Save Lecture</button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="deleteTarget" class="backdrop">
      <div class="modal">
        <h2>Delete this lecture?</h2>
        <p class="sub">{{ deleteTarget.title }} and its feedback will be removed.</p>
        <div class="buttons">
          <button type="button" class="cancel" @click="deleteTarget = null">Cancel</button>
          <button type="button" class="confirm-delete" @click="confirmDelete">Delete</button>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.page { max-width: 1000px; margin: 0 auto; padding: 32px 24px; }
.head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
h1 { margin: 0; font-size: 32px; }
.sub { color: #6b7280; margin: 8px 0 0; }
.add-btn { background: #2563eb; color: #fff; border: 0; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
th { text-align: left; font-size: 12px; text-transform: uppercase; color: #6b7280; background: #f9fafb; padding: 12px 16px; }
td { padding: 14px 16px; border-top: 1px solid #f3f4f6; }
.right { text-align: right; }
.title { font-weight: 600; }
.star { color: #fbbf24; }
.muted { color: #9ca3af; }
.actions { display: flex; gap: 14px; justify-content: flex-end; }
.actions a, .actions button { background: none; border: 0; color: #2563eb; font-weight: 600; cursor: pointer; text-decoration: none; font-size: 14px; padding: 0; }
.actions .danger { color: #dc2626; }
.backdrop { position: fixed; inset: 0; background: rgba(17, 24, 39, 0.5); display: grid; place-items: center; }
.modal { background: #fff; border-radius: 16px; padding: 28px; width: 420px; }
.modal h2 { margin: 0 0 16px; font-size: 20px; }
label { display: block; font-size: 14px; font-weight: 600; }
input[type='text'] { display: block; width: 100%; box-sizing: border-box; margin-top: 6px; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; }
.error { color: #dc2626; font-size: 14px; margin: 8px 0 0; }
.buttons { display: flex; justify-content: flex-end; gap: 12px; margin-top: 20px; }
.cancel { background: #fff; border: 1px solid #d1d5db; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; }
.save { background: #2563eb; color: #fff; border: 0; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; }
.confirm-delete { background: #dc2626; color: #fff; border: 0; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; }
</style>
