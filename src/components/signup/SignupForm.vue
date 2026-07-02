<script setup lang="ts">
import { useSignup } from '@/composables/useSignup'

const { handleSubmitForm, formData, formErrors, signupError, signupSuccess } = useSignup()
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
    <div
      class="w-full flex flex-col gap-3 max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <div class="mb-8 text-center">
        <h2 class="text-2xl font-semibold text-slate-900">Create an account</h2>
        <p class="mt-2 text-sm text-slate-500">Sign up to get started with your new account.</p>
      </div>

      <form @submit.prevent="handleSubmitForm" class="space-y-5 flex flex-col gap-3">
        <div>
          <label for="name" class="mb-2 block text-sm font-medium text-slate-700">Name</label>
          <input
            id="name"
            v-model="formData.name"
            type="text"
            placeholder="Enter your full name"
            class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          <span v-if="formErrors.name" class="text-xs text-red-500">{{ formErrors.name }}</span>
        </div>

        <div>
          <label for="username" class="mb-2 block text-sm font-medium text-slate-700"
            >Username</label
          >
          <input
            id="username"
            v-model="formData.userName"
            type="text"
            placeholder="Choose a username"
            class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          <span v-if="formErrors.userName" class="text-xs text-red-500">{{
            formErrors.userName
          }}</span>
        </div>

        <div>
          <label for="password" class="mb-2 block text-sm font-medium text-slate-700"
            >Password</label
          >
          <input
            id="password"
            v-model="formData.password"
            type="password"
            placeholder="Create a password"
            class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          <span v-if="formErrors.password" class="text-xs text-red-500">{{
            formErrors.password
          }}</span>
        </div>

        <button
          type="submit"
          class="w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Sign up
        </button>
        <span v-if="signupError" class="text-xs text-red-500">{{ signupError }}</span>
        <span v-if="signupSuccess" class="text-xs text-green-500"
          >Signup successful! You can now log in.</span
        >
      </form>

      <p class="mt-6 text-center text-sm text-slate-500">
        Already have an account?
        <a href="/" class="ml-1 font-medium text-sky-600 hover:text-sky-700">Log in</a>
      </p>
    </div>
  </main>
</template>
