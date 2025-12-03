<template>
  <div class="edit-container">
    <div class="edit-box">
      <h2>Edit Salary</h2>

      <form @submit.prevent="onSubmit" class="form">
        <label>Full Name</label>
        <input v-model="employee.name" type="text" required />

        <label>Email</label>
        <input v-model="employee.email" type="email" required />

        <label>Designation</label>
        <input v-model="employee.designation" type="text" required />

        <label>Phone</label>
        <input v-model="employee.phone" type="text" />

        <label>Address</label>
        <input v-model="employee.address" type="text" />

        <label>Base Salary</label>
        <input v-model="employee.base_salary" type="number" required />

        <button type="submit" class="btn">Update Employee</button>
      </form>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '../stores/auth'
import Swal from 'sweetalert2'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const employee = ref({
  name: '',
  email: '',
  designation: '',
  phone: '',
  address: '',
  base_salary: '',
})

/*  Load single employee details */
const loadEmployee = async () => {
  try {
    const res = await axios.get(`http://127.0.0.1:8000/api/employees/${route.params.id}`, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    const emp = res.data
    employee.value = {
      name: emp.user?.name || '',
      email: emp.user?.email || '',
      designation: emp.designation || '',
      phone: emp.phone || '',
      address: emp.address || '',
      base_salary: emp.base_salary || '',
    }
  } catch (error) {
    console.error('❌ Error loading employee:', error)
    Swal.fire({
      icon: 'error',
      title: 'Failed to Load Employee', 
      text: 'Please try again later.',
    })
  }
}

/*  Update employee */
const onSubmit = async () => {
  try {
    await axios.put(`http://127.0.0.1:8000/api/employees/${route.params.id}`, employee.value, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    Swal.fire({
      icon: 'success',
      title: ' Employee Updated Successfully',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1500,
    })


    setTimeout(() => {
      router.push('/admin').then(() => {
        window.location.reload()
      })
    }, 200)
  } catch (error) {
    console.error('❌ Error updating employee:', error.response?.data || error.message)
    Swal.fire({
      icon: 'error',
      title: 'Update Failed',
      text: 'Something went wrong! Please check console for details.',
    })
  }
}

onMounted(loadEmployee)
</script>

<style scoped>
.edit-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f4f5f7;
  animation: fadeIn 0.8s ease-in;
}

.edit-box {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 480px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: slideUp 0.6s ease;
}

h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
  font-weight: 600;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group label {
  font-weight: 500;
  color: #555;
  margin-bottom: 4px;
  display: block;
}

input {
  padding: 0.7rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  outline: none;
  transition: border-color 0.3s ease;
}

input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 4px rgba(37, 99, 235, 0.3);
}

.btn {
  background: #2563eb;
  color: white;
  padding: 0.9rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn:hover {
  background: #1d4ed8;
  transform: scale(1.02);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
