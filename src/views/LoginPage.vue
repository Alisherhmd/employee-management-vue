<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref(null)

const auth = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  error.value = null
  loading.value = true
  try {
    const res = await auth.login(email.value, password.value)

    if (res.user.role === 'employee') {
      router.push('/employee-dashboard')
    } else if (res.user.role === 'admin') { 
      router.push('/admin-dashboard')
    } else {
      router.push('/dashboard')
    }
  } catch (err) {
    if (err?.response?.data?.message) error.value = err.response.data.message
    else error.value = err?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-wrapper">
    <!-- <p v-if="success" class="success">{{ success }}</p>
    <p v-if="error" class="error">{{ error }}</p> -->
    <div class="login-box">
      <h2 class="title">Welcome Back 👋</h2>
      <p class="subtitle">Login to your account</p>

      <form @submit.prevent="handleLogin" class="form">
        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="you@example.com" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="••••••••" required />
        </div>

        <button type="submit" class="btn" :disabled="loading">
          <span v-if="loading">Signing in...</span>
          <span v-else>Sign In</span>
        </button>

        <p v-if="error" class="error">{{ error }}</p>
      </form>

      <p class="terms">
        By signing in, you agree to our
        <a href="#">Terms</a> & <a href="#">Privacy</a>
      </p>
      <p class="forgot-pass">
        <router-link to="/forgot-password">Forgot Password?</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Center box */
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-box {
  width: 100%;
  max-width: 400px;
  padding: 35px 30px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: all 0.3s ease;
}
.login-box:hover {
  /* transform: translateY(-2px); */
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
}

/* Headings */
.title {
  font-size: 26px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 6px;
}
.subtitle {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 25px;
}

/* Form */
.form-group {
  text-align: left;
  margin-bottom: 15px;
}
label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
}
input {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  transition: all 0.2s ease;
}
input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
  outline: none;
}

/* Button */
.btn {
  width: 100%;
  padding: 12px;
  background-color: #2563eb;
  color: white;
  font-size: 15px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s ease;
}
.btn:hover:not(:disabled) {
  background-color: #1d4ed8;
  transform: translateY(-1px);
}
.btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Error message */
.error {
  margin-top: 12px;
  color: #dc2626;
  font-size: 13px;
}

/* Terms */
.terms {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 25px;
}
.terms a {
  color: #2563eb;
  text-decoration: none;
}
.terms a:hover {
  text-decoration: underline;
}
.forgot-pass {
  font-size: 15px;
  color: #2563eb;
}

/* Responsive */
@media (max-width: 480px) {
  .login-box {
    padding: 25px 20px;
  }
  .title {
    font-size: 22px;
  }
}
</style>
