<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const password = ref('')
const role = ref<'student' | 'teacher'>('student')
const error = ref('')

function onSubmit() {
  error.value = ''
  if (password.value.length < 6) {
    error.value = 'Password must have at least 6 characters'
    return
  }
  // static for Check 1: no backend yet
  console.log('register', name.value, email.value, role.value)
}
</script>

<template>
  <main class="page">
    <div class="card">
      <h1>Create your account</h1>
      <p class="sub">Join your academic community for transparent term reviews</p>

      <form @submit.prevent="onSubmit">
        <label>
          Full Name
          <input v-model="name" type="text" placeholder="Alex Rivera" required />
        </label>
        <label>
          University Email
          <input v-model="email" type="email" placeholder="alex@university.edu" required />
        </label>
        <label>
          Password
          <input v-model="password" type="password" placeholder="Create a secure password" required />
        </label>

        <p class="group">Account Role</p>
        <div class="roles">
          <label class="role" :class="{ active: role === 'student' }">
            <input v-model="role" type="radio" value="student" />
            <strong>Student</strong>
            <span>Submit feedback on enrolled lectures</span>
          </label>
          <label class="role" :class="{ active: role === 'teacher' }">
            <input v-model="role" type="radio" value="teacher" />
            <strong>Teacher</strong>
            <span>Manage lectures &amp; view ratings</span>
          </label>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit">Register</button>
      </form>

      <p class="foot">
        Already have an account? <RouterLink to="/login">Sign in</RouterLink>
      </p>
    </div>
  </main>
</template>

<style scoped>
.page { min-height: 100vh; display: grid; place-items: center; background: #f5f7ff; padding: 24px; }
.card { width: 440px; background: #fff; padding: 32px; border-radius: 16px; border: 1px solid #e5e7eb; }
h1 { margin: 0; font-size: 24px; text-align: center; }
.sub { text-align: center; color: #6b7280; margin: 8px 0 24px; font-size: 14px; }
label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 16px; }
input[type='text'], input[type='email'], input[type='password'] {
  display: block; width: 100%; box-sizing: border-box; margin-top: 6px;
  padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px;
}
.group { font-size: 14px; font-weight: 600; margin: 4px 0 8px; }
.roles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
.role { position: relative; border: 1px solid #d1d5db; border-radius: 10px; padding: 12px; margin: 0; cursor: pointer; }
.role.active { border-color: #2563eb; background: #eff6ff; }
.role input { position: absolute; top: 12px; right: 12px; }
.role strong { display: block; margin-top: 18px; }
.role span { display: block; font-weight: 400; color: #6b7280; font-size: 13px; margin-top: 4px; }
.error { color: #dc2626; font-size: 14px; margin: 0 0 12px; }
button { width: 100%; padding: 12px; background: #2563eb; color: #fff; border: 0; border-radius: 8px; font-weight: 600; cursor: pointer; }
.foot { text-align: center; margin-top: 20px; font-size: 14px; }
a { color: #2563eb; }
</style>
