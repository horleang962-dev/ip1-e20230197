<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const password = ref('')

function onSubmit() {
  // static for Check 1: no backend yet
  console.log('login', email.value)
}
</script>

<template>
  <main class="page">
    <div class="card">
      <h1>Course Feedback</h1>
      <p class="sub">Sign in to share or view course feedback</p>
      <form @submit.prevent="onSubmit">
        <label>
          Email address
          <input v-model="email" type="email" placeholder="name@university.edu" required />
        </label>
        <label>
          Password
          <input v-model="password" type="password" placeholder="••••••••" required />
        </label>
        <button type="submit">Login</button>
      </form>
      <p class="foot">
        Don't have an account? <RouterLink to="/register">Register</RouterLink>
      </p>
    </div>
  </main>
</template>

<style scoped>
.page { min-height: 100vh; display: grid; place-items: center; background: #f5f7ff; }
.card { width: 380px; background: #fff; padding: 32px; border-radius: 16px; border: 1px solid #e5e7eb; }
h1 { margin: 0; font-size: 24px; text-align: center; }
.sub { text-align: center; color: #6b7280; margin: 8px 0 24px; }
label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 16px; }
input { display: block; width: 100%; box-sizing: border-box; margin-top: 6px; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; }
button { width: 100%; padding: 12px; background: #2563eb; color: #fff; border: 0; border-radius: 8px; font-weight: 600; cursor: pointer; }
.foot { text-align: center; margin-top: 20px; font-size: 14px; }
a { color: #2563eb; }
</style>
