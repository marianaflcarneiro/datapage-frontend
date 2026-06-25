 import type {LoginPayload, User} from '@/types/auth';

export const login = async (
  payload: LoginPayload
): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const errors = {
        email: '',
        password: ''
      }

      if (payload.email !== 'admin@datapage.com.br') {
        errors.email = 'Email inválido'
      }

      if (payload.password !== '123456') {
        errors.password = 'Senha inválida'
      }

      if (errors.email || errors.password) {
        return reject(errors)
      }

      return resolve({
        id: 1,
        name: 'Mariana Ferreira - Admin',
        email: payload.email
      })
    }, 800)
  })
}