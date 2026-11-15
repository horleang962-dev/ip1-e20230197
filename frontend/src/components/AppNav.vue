<script setup lang="ts">
defineProps<{ role: 'student' | 'teacher'; name: string }>()
</script>

<template>
  <header class="nav">
    <strong class="brand">Evalua</strong>
    <nav>
      <RouterLink v-if="role === 'student'" to="/lectures">Lectures</RouterLink>
      <RouterLink v-else to="/teacher/lectures">My Lectures</RouterLink>
    </nav>
    <div class="right">
      <span class="badge">{{ role === 'student' ? 'Student' : 'Teacher' }}</span>
      <span>{{ name }}</span>
      <RouterLink to="/login" class="logout">Logout</RouterLink>
    </div>
  </header>
</template>

<style scoped>
.nav { display: flex; align-items: center; gap: 24px; padding: 12px 32px; background: #fff; border-bottom: 1px solid #e5e7eb; }
.brand { font-size: 20px; color: #2563eb; }
nav { flex: 1; }
nav a { color: #111827; font-weight: 600; text-decoration: none; }
nav a.router-link-active { color: #2563eb; }
.right { display: flex; align-items: center; gap: 12px; font-size: 14px; }
.badge { background: #eff6ff; color: #1d4ed8; padding: 2px 10px; border-radius: 999px; font-size: 12px; }
.logout { border: 1px solid #d1d5db; border-radius: 8px; padding: 6px 12px; color: #111827; text-decoration: none; }
</style>
