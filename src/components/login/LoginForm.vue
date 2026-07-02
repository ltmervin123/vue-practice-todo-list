<script setup lang="ts">
import { ref } from 'vue'

const username = ref('')
const password = ref('')
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
    <div
      class="flex flex-col gap-3 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <div class="mb-8 text-center">
        <h1 class="text-2xl font-semibold text-slate-900">Welcome back</h1>
        <p class="mt-2 text-sm text-slate-600">Sign in to continue to your account</p>
      </div>

      <form class="flex flex-col gap-3 space-y-5">
        <div>
          <label for="username" class="mb-2 block text-sm font-medium text-slate-700"
            >Username</label
          >
          <input
            id="username"
            v-model="username"
            type="text"
            placeholder="Enter your username"
            class="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <div>
          <label for="password" class="mb-2 block text-sm font-medium text-slate-700"
            >Password</label
          >
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            class="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <button
          type="button"
          class="w-full rounded-lg bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
        >
          Log in
        </button>
      </form>

      <div class="mt-6 text-center text-sm text-slate-500">
        <span>Don’t have an account?</span>
        <a href="/signup" class="ml-1 font-medium text-sky-600 hover:text-sky-700">Sign up</a>
      </div>
    </div>
  </div>
</template>
