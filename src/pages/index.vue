<template>
  <div class="login-container column items-center justify-center">
    <q-card flat class="login-card q-pa-md"> 
      <q-card-section class="column items-center q-gutter-sm">
        <img
          alt="Gestão Veicular logo"
          src="~@/assets/logo-vertical.svg"
          style="width: 131px; height: 78px"
        />
        <q-form @submit="handleLogin" class="q-gutter-sm full-width">
          <q-input
            label='Email'
            v-model="email"
            type='email'
            dark
            rounded
            outlined
            class="full-width"
            :error="!!emailError"
            :error-message="emailError"
            bottom-slots
          />

          <q-input
            label='Senha'
            v-model="password"
            type='password'
            dark
            rounded
            outlined
            class="full-width"
            :error="!!passwordError"
            :error-message="passwordError"
            bottom-slots
          />

          <q-btn
            type='submit'
            color="deep-orange"
            size="md"
            label="Login"
            padding='12px 48px'
            class="full-width"
            rounded
            :loading="authStore.loading"
          />
        </q-form>
      </q-card-section>
    </q-card>
  </div>
</template>

<style scoped lang="scss">
  .login-container{
    background-color: $dark-page;
    min-height: 100vh;
  }
  .login-card{
    background-color: #1D242C;
    width: 348px;
  }
</style>

<script setup lang="ts">
  import {ref} from 'vue'
  import {useAuthStore} from '@/stores/auth.store'
  import {useRouter} from 'vue-router'

  const authStore = useAuthStore()
  const router = useRouter()

  const email = ref('')
  const password = ref('')
  const emailError = ref('')
  const passwordError = ref('')

  const handleLogin = async () => {
    emailError.value = ''
    passwordError.value = ''

    try {
      await authStore.signIn(
        email.value,
        password.value
      )

      router.push('/dashboard')
    } catch (error: any) {
        emailError.value = error.email || ''
        passwordError.value = error.password || ''
    }
  }
</script>
