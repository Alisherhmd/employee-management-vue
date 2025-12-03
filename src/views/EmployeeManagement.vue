<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Manage Employees</h1>
      <button @click="auth.logout()" class="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
    </div>

    <!-- Add Employee Form -->
    <div class="bg-white p-6 rounded shadow mb-8">
      <h2 class="text-lg font-semibold mb-4">Add New Employee</h2>
      <form @submit.prevent="addEmployee" class="grid grid-cols-2 gap-4">
        <input v-model="form.name" placeholder="Name" class="border p-2 rounded" required />
        <input v-model="form.email" placeholder="Email" class="border p-2 rounded" required />
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="border p-2 rounded"
          required
        />
        <input v-model="form.designation" placeholder="Designation" class="border p-2 rounded" />
        <input
          v-model="form.base_salary"
          type="number"
          placeholder="base_salary"
          class="border p-2 rounded"
          required
        />
        <button class="col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
          Add Employee
        </button>
      </form>
    </div>

    <!-- Employee List -->
    <h2 class="text-xl font-semibold mb-4">Employee List</h2>
    <table class="w-full table-auto border">
      <thead>
        <tr class="bg-gray-200">
          <th class="p-2">Name</th>
          <th class="p-2">Email</th>
          <th class="p-2">Designation</th>
          <th class="p-2">base_salary</th>
          <th class="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="emp in employees" :key="emp.id" class="border-t">
          <td class="p-2">{{ emp.user.name }}</td>
          <td class="p-2">{{ emp.user.email }}</td>
          <td class="p-2">{{ emp.designation }}</td>
          <td class="p-2">{{ emp.base_salary }}</td>
          <td class="p-2">
            <button @click="deleteEmployee(emp.id)" class="bg-red-500 text-white px-2 py-1 rounded">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useAuthStore } from '../stores/auth'

const employees = ref([])
const form = ref({
  name: '',
  email: '',
  password: '',
  designation: '',
  base_salary: '',
})
const auth = useAuthStore()

const loadEmployees = async () => {
  const res = await axios.get('http://127.0.0.1:8000/api/employees')
  employees.value = res.data
}

const addEmployee = async () => {
  await axios.post('http://127.0.0.1:8000/api/employees', form.value)
  form.value = {
    name: '',
    email: '',
    password: '',
    designation: '',
    base_salary: '',
  }
  loadEmployees()
}

const deleteEmployee = async (id) => {
  await axios.delete(`http://127.0.0.1:8000/api/employees/${id}`)
  loadEmployees()
}

onMounted(loadEmployees)
</script>
