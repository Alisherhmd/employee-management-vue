<template>
  <div class="create-employee-container">
    <div class="form-card">
      <h2 class="form-title">➕ Create New Employee</h2>

      <form @submit.prevent="createEmployee" class="form">
        <!-- Personal Info -->
        <div class="form-section">
          <h3>👤 Personal Information</h3>
          <div class="form-grid">
            <div class="form-group">
              <label>Name</label>
              <input v-model="form.name" type="text" required />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input v-model="form.email" type="email" required />
            </div>
            <div class="form-group">
              <label>Password</label>
              <input v-model="form.password" type="password" required />
            </div>
            <div class="form-group">
              <label>Phone</label>
              <input v-model="form.phone" type="text" placeholder="+92..." />
            </div>
            <div class="form-group">
              <label>Address</label>
              <input v-model="form.address" type="text" />
            </div>
          </div>
        </div>

        <!-- Job Details -->
        <div class="form-section">
          <h3>💼 Job Details</h3>
          <div class="form-grid">
            <div class="form-group">
              <label>Designation</label>
              <input v-model="form.designation" type="text" required />
            </div>

            <div class="form-group">
              <label>Base Salary (Rs.)</label>
              <input v-model="form.base_salary" type="number" min="0" required />
            </div>

            <div class="form-group">
              <label>Joining Date</label>
              <input v-model="form.joining_date" type="date" required />
            </div>

            <div class="form-group">
              <label>Role</label>
              <select v-model="form.role" required>
                <option disabled value="">Select Role</option>
                <option value="employee">Employee</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Submit -->
        <div class="submit-wrapper">
          <button type="submit" class="submit-btn">Create User</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
  designation: '',
  phone: '',
  address: '',
  base_salary: '',
  role: '',
  joining_date: '',
})

const createEmployee = async () => {
  try {
    const response = await axios.post('http://127.0.0.1:8000/api/employees', form.value, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    await Swal.fire({
      title: '🎉 Success!',
      text: response.data.message || 'Employee created successfully!',
      icon: 'success',
      confirmButtonColor: '#2563eb',
    })

    Object.keys(form.value).forEach((key) => (form.value[key] = ''))
    router.push('/admin')
  } catch (err) {
    console.error('Error creating employee:', err.response?.data || err.message)


    Swal.fire({
      title: '❌ Error!',
      text: err.response?.data?.message || 'Failed to create employee. Please try again.',
      icon: 'error',
      confirmButtonColor: '#ef4444',
    })
  }
}
</script>

<style scoped>
.create-employee-container {
  display: flex;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
  min-height: 100vh;
}

.form-card {
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  padding: 2rem 2.5rem;
  width: 100%;
  max-width: 800px;
  animation: fadeIn 0.5s ease;
}

.form-title {
  text-align: center;
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 1.5rem;
}

.form-section {
  margin-bottom: 1.5rem;
}

.form-section h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2563eb;
  margin-bottom: 0.8rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.3rem;
}

input,
select {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0.6rem 0.8rem;
  transition: all 0.3s ease;
}

input:focus,
select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}

.submit-wrapper {
  text-align: center;
  margin-top: 1rem;
}

.submit-btn {
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0.8rem 2rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.3s,
    transform 0.2s;
}

.submit-btn:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
