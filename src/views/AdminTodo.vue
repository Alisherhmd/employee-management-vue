<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Admin Todo List</h1>

    <div>
      <input v-model="task" placeholder="Enter task" class="border p-2 rounded w-1/2" />

      <button @click="addTask" class="bg-blue-600 text-white px-4 py-2 rounded ml-2">
        Add Task
      </button>
    </div>

    <ul class="mt-4">
      <li v-for="(t, index) in todos" :key="index" class="p-2 border-b">
        {{ t }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import Swal from 'sweetalert2'

const employees = ref([])
const tasks = ref([])

const employee_id = ref('')
const title = ref('')

onMounted(async () => {
  employees.value = (await axios.get('/employees')).data
  tasks.value = (await axios.get('/admin/tasks')).data
})

const addTask = async () => {
  if (!employee_id.value || !title.value) {
    Swal.fire('Error', 'Fill all fields!', 'error')
    return
  }

  await axios.post('/tasks', {
    employee_id: employee_id.value,
    title: title.value,
  }) 

  Swal.fire('Success!', 'Task Assigned!', 'success')

  tasks.value = (await axios.get('/admin/tasks')).data
  title.value = ''
}
</script>

<style scoped>
.todo {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
input,
select {
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
}
button {
  padding: 10px;
  width: 100%;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 8px;
}
</style>
