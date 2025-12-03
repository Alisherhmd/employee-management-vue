<template>
  <div class="tasks">
    <h2>My Tasks</h2>

    <ul>
      <li v-for="t in tasks" :key="t.id">
        <input type="checkbox" :checked="t.is_completed" @change="toggle(t.id)" />

        <span :style="{ textDecoration: t.is_completed ? 'line-through' : '' }">
          {{ t.title }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const tasks = ref([])

onMounted(async () => {
  tasks.value = (await axios.get('/employee/tasks')).data
})

const toggle = async (id) => {
  await axios.post(`/task/toggle/${id}`)
  tasks.value = (await axios.get('/employee/tasks')).data
}
</script>

<style scoped>
.tasks {
  max-width: 600px;
  margin: auto;
}
li {
  margin-bottom: 10px;
}
</style>
