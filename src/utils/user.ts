import type { User } from '@/types/user'

export function loadUsers(): User[] {
  const usersJson = localStorage.getItem('users') || ''
  if (!usersJson) {
    return [] as User[]
  }
  const users = JSON.parse(usersJson) || ([] as User[])
  return users
}

export function saveUser(users: User[]): void {
  localStorage.setItem('users', JSON.stringify(users))
}
