<template>
  <div class="page">
    <div class="box">
      <h2>Change Password</h2>

      <!-- Show employee name -->
      <label class="emp-label">
        Changing Password for: <strong>{{ employee.user?.name || 'N/A' }}</strong>
      </label>

      <input type="password" v-model="newPassword" placeholder="Enter new password" />

      <button @click="updatePassword">Update Password</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const employee = ref({})
const newPassword = ref('')

const loadEmployee = async () => {
  try {
    const res = await axios.get(`http://127.0.0.1:8000/api/employees/${route.params.id}`)
    employee.value = res.data
  } catch (error) {
    console.error(error)
    alert('Failed to load employee')
  }
}

const updatePassword = async () => {
  if (!newPassword.value) { 
    alert('Please enter a new password')
    return
  }

  try {
    const res = await axios.post(
      `http://127.0.0.1:8000/api/admin/change-password/${route.params.id}`,
      { password: newPassword.value },
    )
    alert(res.data.message || 'Password updated successfully')
    router.push('/admin')
  } catch (error) {
    console.error('Error updating password:', error.response?.data || error)
    alert(error.response?.data?.message || 'Error updating password')
  }
}

onMounted(loadEmployee)
</script>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  padding: 40px;
}
.box {
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
}
h2 {
  font-size: 1.6rem;
  font-weight: 800;
  color: #1e3a8a;
  margin-bottom: 20px;
}
.emp-label {
  display: block;
  font-size: 1rem;
  color: #374151;
  margin-bottom: 10px;
  font-weight: 500;
}
input {
  width: 100%;
  padding: 12px;
  font-size: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  outline: none;
  margin-bottom: 15px;
}
input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
}
button {
  width: 100%;
  padding: 12px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}
button:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}
</style>
