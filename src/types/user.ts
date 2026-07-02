import z from 'zod'

export const userSchema = z.object({
  id: z.string(),
  name: z
    .string()
    .min(1, {
      message: 'Name is required',
    })
    .max(100, {
      message: 'Name must be at most 100 characters long',
    }),
  userName: z
    .string()
    .min(1, {
      message: 'Username is required',
    })
    .max(100, {
      message: 'Username must be at most 100 characters long',
    }),
  password: z
    .string()
    .min(8, {
      message: 'Password is required and must be at least 8 characters long',
    })
    .max(100, {
      message: 'Password must be at most 100 characters long',
    }),
})

export type User = z.infer<typeof userSchema>
