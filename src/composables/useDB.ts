import type { User } from '@/types/user'
import { loadUsers, saveUser } from '@/utils/user'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUsers = defineStore('users', () => {
  const users = ref<User[]>(loadUsers())

  function addUser(user: User) {
    saveUser([...users.value, user])
    users.value.push(user)
  }

  function findUserByUserName(userName: string): User | null {
    return users.value.find((user) => user.userName === userName) || null
  }

  return {
    addUser,
    findUserByUserName,
  }
})
