<template>
  <div class="attendance-history">
    <!-- Header -->
    <div class="header">
      <h1>🙋🏻‍♂️ My Attendance Record</h1>
      <div class="filter">
        <label for="month">Filter by Month:</label>
        <input id="month" type="month" v-model="selectedMonth" @change="filterByMonth" />
      </div>
    </div>

    <!-- Attendance Table -->
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredAttendance" :key="item.id" class="table-row">
            <td>{{ item.date }}</td>
            <td>
              <span :class="['status', item.status.toLowerCase()]">
                {{ item.status }}
              </span>
            </td>
            <td>{{ item.remarks || '---' }}</td>
          </tr>
          <tr v-if="filteredAttendance.length === 0">
            <td colspan="3" class="no-data">No attendance record found for this month.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const attendanceData = ref([])
const selectedMonth = ref(new Date().toISOString().slice(0, 7))

onMounted(async () => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/employee/attendances', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
    attendanceData.value = res.data.data 
  } catch (error) {
    console.error('Error fetching attendance:', error)
  }
})

const filteredAttendance = computed(() =>
  attendanceData.value.filter((item) => item.date.startsWith(selectedMonth.value)),
)

const filterByMonth = () => {
}
</script>

<style scoped>
/* ===== Main Container ===== */
.attendance-history {
  max-width: 900px;
  margin: 40px auto;
  background: linear-gradient(145deg, #ffffff, #f3f4f6);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.6s ease;
}

/* ===== Header Section ===== */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 25px;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 10px;
}

.header h1 {
  font-size: 1.6rem;
  font-weight: 700;
  color: #1e293b;
}

.filter {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter label {
  font-weight: 500;
  color: #334155;
}

.filter input {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  outline: none;
  transition: all 0.3s ease;
}

.filter input:hover,
.filter input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
}

/* ===== Table ===== */
.table-wrapper {
  overflow-x: auto;
  background: white;
  border-radius: 12px;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;
}

thead {
  background: #2563eb;
  color: white;
}

th {
  text-align: left;
  padding: 14px 16px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

td {
  padding: 14px 16px;
  border-bottom: 1px solid #e2e8f0;
  color: #334155;
}

.table-row:hover {
  background: #f1f5f9;
  transition: 0.3s;
}

/* ===== Status===== */
.status {
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 20px;
  text-transform: capitalize;
  font-size: 0.9rem;
}

.status.present {
  color: #15803d;
  background: #dcfce7;
}

.status.absent {
  color: #b91c1c;
  background: #fee2e2;
}

.status.leave {
  color: #92400e;
  background: #fef3c7;
}

.no-data {
  text-align: center;
  padding: 20px;
  color: #64748b;
  font-style: italic;
}

/* ===== Animation ===== */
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

/* ===== Responsive ===== */
@media (max-width: 600px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .filter {
    width: 100%;
    justify-content: space-between;
  }

  h1 {
    font-size: 1.4rem;
  }
}
</style>
