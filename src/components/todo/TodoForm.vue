<script setup lang="ts">
const mockTodos = [
  { id: 1, title: 'Buy groceries' },
  { id: 2, title: 'Write project report' },
  { id: 3, title: 'Schedule team meeting' },
]
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
    <div
      class="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-3"
    >
      <div class="mb-6">
        <h2 class="text-2xl font-semibold text-slate-900">Todo List</h2>
        <p class="mt-1 text-sm text-slate-500">Manage your tasks with a simple todo form.</p>
      </div>

      <div class="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="What needs to be done?"
          class="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
        <button
          type="button"
          class="rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Add Todo
        </button>
      </div>

      <ul class="mt-6 flex flex-col gap-3">
        <li
          v-for="todo in mockTodos"
          :key="todo.id"
          class="flex flex-col rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 transition hover:bg-slate-50"
        >
          <span class="text-sm font-medium text-slate-700 py-3">{{ todo.title }}</span>
          <div class="flex gap-2">
            <button
              class="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
            >
              Update
            </button>
            <button
              class="rounded-lg border border-rose-200 px-3 py-1.5 text-sm text-rose-600 hover:bg-rose-50"
            >
              Remove
            </button>
          </div>
        </li>
      </ul>
    </div>
  </main>
</template>
