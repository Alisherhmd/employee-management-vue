<template>
  <div class="dashboard">
    <!-- Header -->
    <header class="dashboard-header">
      <h1>Welcome, {{ employee.user?.name || 'Employee' }}</h1>
      <div class="header-actions">
        <button @click="goToAttendance" class="attendance-btn">🙋🏻‍♂️ My Attendance</button>
        <button @click="auth.logout()" class="logout-btn">Logout</button>
      </div>
    </header>

    <!-- Stats Section -->
    <section class="stats-grid">
      <div class="stat-card">
        <h3>Base Salary</h3>
        <p>Rs. {{ employee.base_salary || 0 }}</p>
      </div>

      <div class="stat-card">
        <h3>Bonus</h3>
        <p class="text-2xl font-bold text-green-600">Rs. {{ employee.bonus || 0 }}</p>
        <div
          v-if="employee.bonus_reason"
          class="mt-2 bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm flex items-center justify-center gap-2"
        >
          🎉 <span>{{ employee.bonus_reason }}</span>
        </div>
        <div v-else class="mt-2 text-gray-400 text-sm italic">No bonus reason provided</div>
      </div>

      <div class="stat-card">
        <h3>Deduction</h3>
        <p class="text-2xl font-bold text-red-600">Rs. {{ employee.deduction_amount || 0 }}</p>
        <div
          v-if="employee.deduction_reason"
          class="mt-3 bg-red-100 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm font-medium"
        >
          ⚠️ {{ employee.deduction_reason }}
        </div>
        <div v-else class="mt-3 text-gray-400 text-sm italic">No deduction reason provided</div>
      </div>

      <div class="stat-card highlight">
        <h3>Final Salary</h3>
        <p>Rs. {{ employee.final_salary || 0 }}</p>
      </div>
    </section>

    <!-- Main Info -->
    <section class="main-info">
      <div class="info-card">
        <h2>👤 Employee Information</h2>
        <div class="info-grid">
          <div>
            <p><strong>Name:</strong> {{ employee.user?.name }}</p>
            <p><strong>Email:</strong> {{ employee.user?.email }}</p>
            <p><strong>Phone:</strong> {{ employee.phone || 'N/A' }}</p>
          </div>
          <div>
            <p><strong>Designation:</strong> {{ employee.designation }}</p>
            <p><strong>Address:</strong> {{ employee.address || 'N/A' }}</p>
            <p><strong>Joining Date:</strong> {{ formatDate(employee.joining_date) }}</p>
          </div>
        </div>
      </div>

      <!-- Payroll Summary -->
      <div class="info-card">
        <h2>📄 Payroll Summary</h2>
        <div v-if="payrolls.length === 0">
          <p>No payroll records available yet.</p>
        </div>
        <div v-else>
          <table class="payroll-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Salary</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="payroll in payrolls" :key="payroll.id">
                <td>{{ payroll.month }}</td>
                <td>Rs. {{ payroll.final_salary }}</td>
                <td>
                  <button @click="viewSlip(payroll.id)" class="view-slip-btn">View Salary Slip</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const employee = ref({})
const payrolls = ref([])

const loadEmployeeData = async () => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/dashboard/employee', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
    employee.value = res.data.employee
  } catch (error) {
    console.error('Error loading employee data:', error)
  }
}

const loadPayrolls = async () => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/dashboard/employee/payrolls', {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
    payrolls.value = res.data
  } catch (error) {
    console.error('Error loading payroll data:', error)
  }
}

const goToAttendance = () => {
  router.push('/employee/attendance')
}

const viewSlip = (payrollId) => {
  router.push(`/employee/salary-slip/${payrollId}`)
}

onMounted(() => {
  loadEmployeeData()
  loadPayrolls()
})

const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-GB')
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2ff, #e0f2fe);
  padding: 30px;
  font-family: 'Segoe UI', sans-serif;
  color: #1e293b;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e3a8a;
  color: white;
  padding: 18px 30px;
  border-radius: 12px;
  margin-bottom: 35px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.header-actions {
  display: flex;
  gap: 12px;
}

.attendance-btn {
  background: linear-gradient(135deg, #0851c6, #2f7ddd);
  color: white;
  border: none;
  padding: 8px 18px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}
.attendance-btn:hover {
  background: #1350d4;
  /* transform: translateY(-2px); */
}

.logout-btn {
  background: white;
  color: #051d5e;
  border: none;
  padding: 8px 20px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}
.logout-btn:hover {
  background: #e0e7ff;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 25px;
  margin-bottom: 35px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 25px 20px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: 0.3s ease;
}
.stat-card:hover {
  transform: translateY(-5px);
}
.stat-card.highlight {
  background: linear-gradient(135deg, #1e40af, #3b82f6);
  color: white;
}

.main-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 30px;
}

.info-card {
  background: white;
  border-radius: 12px;
  padding: 25px 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.info-card h2 {
  color: #1e3a8a;
  margin-bottom: 20px;
  font-size: 1.3rem;
  border-bottom: 2px solid #1e3a8a;
  display: inline-block;
  padding-bottom: 5px;
}

.info-grid {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}
.info-grid p {
  margin: 6px 0;
  font-size: 0.95rem;
}

.payroll-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}
.payroll-table th,
.payroll-table td {
  border: 1px solid #e2e8f0;
  padding: 10px 12px;
  text-align: left;
}
.payroll-table th {
  background: #1e3a8a;
  color: white;
}
.payroll-table tr:nth-child(even) {
  background: #f8fafc;
}
.payroll-table tr:hover {
  background: #e0f2fe;
  transition: 0.3s;
}

/*  View Slip Button */
.view-slip-btn {
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}
.view-slip-btn:hover {
  background: #1e40af;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
  .main-info {
    grid-template-columns: 1fr;
  }
  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
