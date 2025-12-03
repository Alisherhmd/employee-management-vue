<template>
  <div class="attendance-container">
    <div class="header">
      <h2>📅 Employee's Attendance</h2>
      <p class="subtext">Mark daily attendance for all employees</p>
    </div>

    <!--  Success Message -->
    <transition name="fade">
      <div v-if="successMessage" class="alert success">
        {{ successMessage }}
      </div>
    </transition>

    <!--  Error Message -->
    <transition name="fade">
      <div v-if="errorMessage" class="alert error">
        {{ errorMessage }}
      </div>
    </transition>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Status</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in employees" :key="emp.id">
            <td>{{ emp.user?.name }}</td>
            <td><input type="date" v-model="emp.attendance.date" /></td>
            <td>
              <select v-model="emp.attendance.status">
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Leave">Leave</option>
              </select>
            </td>
            <td>
              <input type="text" v-model="emp.attendance.remarks" placeholder="Optional remark" />
            </td>
            <td>
              <button @click="markAttendance(emp)" class="btn">Save</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const employees = ref([])
const successMessage = ref('')
const errorMessage = ref('')

onMounted(async () => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/employees', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    // Each employee gets thir own
    employees.value = res.data.map((emp) => ({
      ...emp,
      attendance: { 
        date: new Date().toISOString().split('T')[0],
        status: 'Present',
        remarks: '',
      },
    }))
  } catch (error) {
    console.error('Error fetching employees:', error)
    errorMessage.value = '❌ Failed to load employee data.'
    setTimeout(() => (errorMessage.value = ''), 3000)
  }
})

const markAttendance = async (emp) => {
  try {
    await axios.post(
      'http://127.0.0.1:8000/api/attendances',
      {
        employee_id: emp.id,
        date: emp.attendance.date,
        status: emp.attendance.status,
        remarks: emp.attendance.remarks,
      },
      { headers: { Authorization: `Bearer ${auth.token}` } },
    )

    //  Success
    successMessage.value = `✅ Attendance marked for ${emp.user?.name}!`
    errorMessage.value = ''
    setTimeout(() => (successMessage.value = ''), 3000)
  } catch (error) {
    console.error('Error marking attendance:', error)
    successMessage.value = ''
    errorMessage.value = '❌ Attendance already marked.'
    setTimeout(() => (errorMessage.value = ''), 3000)
  }
}
</script>

<style scoped>
.attendance-container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 30px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  animation: fadeIn 0.6s ease-in-out;
}

.header {
  text-align: center;
  margin-bottom: 20px;
}

h2 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 5px;
}

.subtext {
  color: #64748b;
  font-size: 0.95rem;
}

/*  Alert Boxes */
.alert {
  text-align: center;
  padding: 12px 20px;
  margin-bottom: 20px;
  border-radius: 10px;
  font-weight: 600;
  width: 100%;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.success {
  background-color: #d1fae5;
  color: #065f46;
  border: 1px solid #10b981;
}

.error {
  background-color: #fee2e2;
  color: #991b1b;
  border: 1px solid #ef4444;
}

/* Fade animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.table-wrapper {
  overflow-x: auto;
  border-radius: 10px;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
  background: #f9fafb;
  border-radius: 10px;
  overflow: hidden;
}

th,
td {
  text-align: left;
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
}

th {
  background: #f1f5f9;
  color: #334155;
  font-weight: 600;
}

tr:hover {
  background: #f8fafc;
  transition: background 0.2s ease-in-out;
}

input[type='date'],
input[type='text'],
select {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #fff;
  outline: none;
  font-size: 0.9rem;
  width: 100%;
  transition: border-color 0.2s ease-in-out;
}

input:focus,
select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
}

.btn {
  background: #2563eb;
  color: #fff;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease-in-out;
}

.btn:hover {
  background: #1d4ed8;
  transform: scale(1.03);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
