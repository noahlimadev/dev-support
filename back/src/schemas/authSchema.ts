import { z } from 'zod'

export const registerSchema = z.object({
    name: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres'),
    email: z.email('E-mail inválido'),
    password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
    captchaToken: z.string().min(1, 'Verificação CAPTCHA é obrigatória'),
})

export const loginSchema = z.object({
    email: z.email('Email inválido'),
    password: z.string().min(1, 'A senha é obrigatória'),
    captchaToken: z.string().min(1, 'Verificação CAPTCHA é obrigatória'),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
