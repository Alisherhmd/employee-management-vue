<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const email = ref('')
const oldPassword = ref('')
const newPassword = ref('')
const loading = ref(false)
const message = ref('')
const error = ref(null)

const router = useRouter()

const handleForgotPassword = async () => {
  error.value = null
  message.value = ''
  loading.value = true

  try {
    const response = await axios.post('http://127.0.0.1:8000/api/forgot-password', {
      email: email.value,
      old_password: oldPassword.value,
      new_password: newPassword.value,
    })

    message.value = response.data.message || 'Password reset successfully!'
    setTimeout(() => router.push('/login'), 1500)
  } catch (err) {
    error.value = err.response?.data?.message || 'Something went wrong. Please try again.'
  } finally { 
    loading.value = false
  }
}
</script>

<template>
  <div class="forgot-wrapper">
    <div class="forgot-box">
      <h2 class="title">Forgot Password </h2>
      <p class="subtitle">Reset your account password</p>

      <form @submit.prevent="handleForgotPassword" class="form">
        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="you@example.com" required />
        </div>

        <div class="form-group">
          <label>Old Password</label>
          <input v-model="oldPassword" type="password" placeholder="Enter old password" required />
        </div>

        <div class="form-group">
          <label>New Password</label>
          <input v-model="newPassword" type="password" placeholder="Enter new password" required />
        </div>

        <button type="submit" class="btn" :disabled="loading">
          <span v-if="loading">Updating...</span>
          <span v-else>Reset Password</span>
        </button>

        <p v-if="message" class="success">{{ message }}</p>
        <p v-if="error" class="error">{{ error }}</p>
      </form>

      <p class="terms">
        <router-link to="/login">Back to Login</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.forgot-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.forgot-box {
  width: 100%;
  max-width: 400px;
  padding: 35px 30px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: all 0.3s ease;
}
.forgot-box:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
}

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

.success {
  margin-top: 12px;
  color: #16a34a;
  font-size: 13px;
}
.error {
  margin-top: 12px;
  color: #dc2626;
  font-size: 13px;
}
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
</style>
