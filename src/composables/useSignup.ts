import type { User } from '@/types/user'
import { userSchema } from '@/types/user'
import { generateUserId } from '@/utils/number'
import { useUsers } from '@/composables/useDB'
import { reactive, ref, watch } from 'vue'

export const useSignup = () => {
  const { addUser, findUserByUserName } = useUsers()
  const resetTimer = ref<ReturnType<typeof setTimeout> | null>(null)
  const formData = reactive<Pick<User, 'name' | 'userName' | 'password'>>({
    name: '',
    userName: '',
    password: '',
  })
  const formErrors = reactive<Pick<User, 'name' | 'userName' | 'password'>>({
    name: '',
    userName: '',
    password: '',
  })
  const signupError = ref('')
  const signupSuccess = ref(false)

  const clearResetTimer = () => {
    if (resetTimer.value) {
      clearTimeout(resetTimer.value)
      resetTimer.value = null
    }
  }

  const showStatus = (showSuccess = false, errorMessage = '') => {
    clearResetTimer()

    signupError.value = errorMessage
    signupSuccess.value = showSuccess

    resetTimer.value = setTimeout(() => {
      signupError.value = ''
      signupSuccess.value = false
    }, 4000)
  }

  watch(
    formData,
    () => {
      formErrors.name = ''
      formErrors.userName = ''
      formErrors.password = ''
    },
    { deep: true },
  )

  function handleSubmitForm() {
    const { name, userName, password } = formData

    const user = userSchema.safeParse({
      id: generateUserId(),
      name,
      userName,
      password,
    })

    if (!user.success) {
      user.error.issues.forEach((issue) => {
        const field = issue.path[0]
        if (field === 'name' || field === 'userName' || field === 'password') {
          formErrors[field] = issue.message
        }
      })
      return
    }

    const existingUser = findUserByUserName(user.data.userName)

    if (existingUser) {
      showStatus(false, 'Username already exists. Please choose a different username.')
      return
    }

    addUser(user.data)

    showStatus(true)
    formData.name = ''
    formData.userName = ''
    formData.password = ''
  }

  return {
    handleSubmitForm,
    formData,
    formErrors,
    signupError,
    signupSuccess,
  }
}
