<template>
  <div class="salary-slip-page">
    <div v-if="loading" class="loading">Loading salary slip...</div>

    <div v-else class="slip-card" id="salary-slip">
      <div class="header">
        <!-- <img src="/logo.png" alt="Company Logo" class="logo" /> -->
        <div class="company-info">
          <h1>Company Pvt. Ltd.</h1>
          <p>Salary Slip — {{ payroll.month }}</p>
        </div>
      </div>

      <hr />

      <div class="employee-info">
        <p><strong>Name:</strong> {{ employee.user?.name }}</p>
        <p><strong>Email:</strong> {{ employee.user?.email }}</p>
        <p><strong>Designation:</strong> {{ employee.designation }}</p>
        <p><strong>Joining Date:</strong> {{ employee.joining_date }}</p>
      </div>

      <table class="salary-table">
        <tr>
          <th>Earnings</th>
          <th>Amount (Rs.)</th>
        </tr>
        <tr>
          <td>Base Salary</td>
          <td>{{ payroll.base_salary }}</td>
        </tr>
        <tr>
          <td>Bonus</td>
          <td>{{ payroll.bonus }}</td>
        </tr>
        <tr>
          <td>Allowance</td>
          <td>{{ payroll.allowance || 0 }}</td>
        </tr>

        <tr class="divider-row">
          <td colspan="2"></td>
        </tr>

        <tr>
          <th>Deductions</th>
          <th>Amount (Rs.)</th>
        </tr>
        <tr>
          <td>Late/Absent Deduction</td>
          <td>{{ payroll.deduction_amount }}</td>
        </tr>

        <tr class="total-row">
          <th>Net Salary</th>
          <th>Rs. {{ payroll.final_salary }}</th>
        </tr>
      </table>

      <div class="footer">
        <p><strong>Generated on:</strong> {{ new Date().toLocaleDateString() }}</p>
      </div>
    </div>

    <div v-if="!loading" class="actions">
      <button @click="downloadPDF" class="download-btn">📄 Download PDF</button>
      <button @click="$router.push({ name: 'EmployeeDashboard' })" class="back-btn">⬅ Back</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const route = useRoute()
const payroll = ref({})
const employee = ref({})
const loading = ref(true)
onMounted(async () => {
  try {
    const res = await axios.get(`http://127.0.0.1:8000/api/employee/payroll/${route.params.id}`, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
    payroll.value = res.data.payroll
    employee.value = res.data.employee
  } catch (err) {
    console.error('Error fetching salary slip:', err)
  } finally {
    loading.value = false 
  }
})

const downloadPDF = async () => {
  const element = document.getElementById('salary-slip')
  const canvas = await html2canvas(element, { scale: 2 })
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const width = pdf.internal.pageSize.getWidth()
  const height = (canvas.height * width) / canvas.width
  pdf.addImage(imgData, 'PNG', 0, 0, width, height)
  pdf.save(`Salary_Slip_${payroll.value.month}.pdf`)
}
</script>

<style scoped>
.salary-slip-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #f1f5f9;
  min-height: 100vh;
  padding: 40px 20px;
}

.loading {
  background: white;
  padding: 20px 40px;
  border-radius: 10px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-weight: 600;
  color: #1e3a8a;
}

.slip-card {
  background: #fff;
  width: 600px;
  max-width: 95%;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.5s ease;
}

.header {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  width: 60px;
  height: 60px;
}

.company-info h1 {
  margin: 0;
  font-size: 20px;
  color: #1e3a8a;
}

.company-info p {
  color: #475569;
  margin: 0;
}

.employee-info {
  margin: 20px 0;
  line-height: 1.6;
  color: #334155;
}

.salary-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.salary-table th,
.salary-table td {
  border: 1px solid #e2e8f0;
  padding: 10px 12px;
  text-align: left;
}

.salary-table th {
  background: #1e3a8a;
  color: white;
}

.divider-row td {
  border: none;
  height: 10px;
}

.total-row {
  background: #e0f2fe;
  font-weight: 700;
}

.footer {
  margin-top: 25px;
  text-align: center;
  color: #475569;
  font-size: 14px;
}

.actions {
  margin-top: 25px;
  display: flex;
  gap: 10px;
}

.download-btn,
.back-btn {
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  font-weight: 600;
  cursor: pointer;
  color: white;
  transition: 0.3s;
}

.download-btn {
  background: #16a34a;
}

.download-btn:hover {
  background: #15803d;
}

.back-btn {
  background: #2563eb;
}

.back-btn:hover {
  background: #1d4ed8;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
