import {defineStore } from 'pinia'
import {login} from '../services/auth.service'
import type {User} from '../types/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    loading: false,
  }),

  actions: {
    async signIn(email: string, password: string) {
      this.loading = true

      try {
        const user = await login({
          email,
          password,
        })

        this.user = user

        return user
      } finally {
        this.loading = false
      }
    },
  },

  getters: {
    isAuthenticated: (state) => !!state.user,
  }
})