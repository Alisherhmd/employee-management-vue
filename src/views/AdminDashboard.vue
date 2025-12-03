<template>
  <div class="admin-dashboard">
    <!-- Header -->
    <div class="header">
      <div class="header-left">
        <h1>Welcome, {{ auth.user?.name || 'Admin' }}</h1>
      </div>

      <div class="header-actions">
        <button @click="$router.push('/create-employee')" class="create-btn">+ Add Employee</button>
        <button @click="auth.logout()" class="logout-btn">Logout</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="stats">
      <div class="card employees">
        <div class="card-icon">👥</div>
        <h2>Total Employees</h2>
        <p>{{ stats.totalEmployees }}</p>
      </div>

      <div class="card payrolls">
        <div class="card-icon">💰</div>
        <h2>Total Payrolls</h2>
        <p>{{ stats.totalPayrolls }}</p>
      </div>

      <div class="card payout">
        <div class="card-icon">📊</div>
        <h2>Total Payout</h2>
        <p>{{ stats.totalPayout }}</p>
      </div>
    </div>

    <!-- Employees Table -->
    <div class="table-section">
      <div class="table-header">
        <h2>Employees Salary Management</h2>
        <button
          @click="$router.push('/admin-todo')"
          class="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Todo List
        </button>
        <button @click="$router.push('/admin/attendance')" class="mark-btn">
          Mark Employee Attendance
        </button>
      </div>
    </div>

    <div class="table-wrapper">
      <div class="table-container">
        <table class="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Joining Date</th>
              <th>Base Salary</th>
              <th>Bonus</th>
              <th>Bonus Reason</th>
              <th>Deduction</th>
              <th>Deduction Reason</th>
              <th>Final Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="emp in employees" :key="emp.id">
              <td>{{ emp.id }}</td>
              <td>{{ emp.user?.name }}</td>
              <td>{{ emp.user?.email }}</td>
              <td>{{ emp.designation || '-' }}</td>
              <td>{{ emp.joining_date || '-' }}</td>
              <td>Rs. {{ emp.base_salary }}</td>

              <td>
                <input
                  v-model.number="emp.bonus"
                  type="number"
                  placeholder="Bonus"
                  class="table-input"
                />
              </td>

              <td>
                <select v-model="emp.bonus_reason" class="dropdown">
                  <option disabled value="">Select Reason</option>
                  <option value="Outstanding performance">Outstanding performance</option>
                  <option value="Extra working hours">Extra working hours</option>
                  <option value="Target achieved">Target achieved</option>
                  <option value="Yearly Bonus">Yearly Bonus</option>
                  <option value="Other">Other</option>
                </select>
              </td>

              <td>
                <input
                  v-model.number="emp.deduction_amount"
                  type="number"
                  placeholder="Deduction"
                  class="table-input"
                />
              </td>

              <td>
                <select v-model="emp.deduction_reason" class="dropdown">
                  <option disabled value="">Select Reason</option>
                  <option value="Late arrival">Late arrival</option>
                  <option value="Leave without notice">Leave without notice</option>
                  <option value="Low performance">Low performance</option>
                  <option value="Other">Other</option>
                </select>
              </td>

              <td class="font-bold text-green-700">
                Rs.
                {{ (emp.base_salary + (emp.bonus || 0) - (emp.deduction_amount || 0)).toFixed() }}
              </td>

              <td class="actions-cell">
                <div class="dropdown-wrapper" @click.stop="toggleDropdown(emp.id)">
                  <button class="three-dot-btn">
                    <span></span>
                    <span></span>
                    <span></span>
                  </button>

                  <div v-if="openDropdownId === emp.id" class="dropdown-menu animated-dropdown">
                    <button @click="updateSalary(emp)" class="dropdown-item">Save Salary</button>

                    <button @click="deleteEmployee(emp.id)" class="dropdown-item">
                      Delete Employee 
                    </button>

                    <button @click="generateNextMonthSalary(emp.id)" class="dropdown-item">
                      Generate Next Month Salary
                    </button>

                    <button @click="editEmployee(emp.id)" class="dropdown-item">Edit Salary</button>

                    <button @click="goChangePassword(emp.id)" class="dropdown-item">
                      Change Password
                    </button>

                    <button @click="admin-todo" class="dropdown-item">
                      Assign Task
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
// import AdminTodo from './AdminTodo.vue'

const stats = ref({})
const employees = ref([])
const auth = useAuthStore()
const router = useRouter()
const openDropdownId = ref(null)

onMounted(async () => {
  await loadDashboard()
  await loadEmployees()
})

// Dashboard stats
const loadDashboard = async () => {
  const res = await axios.get('http://127.0.0.1:8000/api/dashboard/admin', {
    headers: { Authorization: `Bearer ${auth.token}` },
  })
  stats.value = res.data
}

// Navigate to edit employee
const editEmployee = (id) => {
  router.push(`/admin/edit-employee/${id}`)
}

// Navigate to change password page
const goChangePassword = (id) => {
  router.push(`/admin/change-password/${id}`)
}

//three dot icon
const toggleDropdown = (id) => {
  if (openDropdownId.value === id) {
    openDropdownId.value = null
  } else {
    openDropdownId.value = id
  }
}

// Employees list
const loadEmployees = async () => {
  const res = await axios.get('http://127.0.0.1:8000/api/employees', {
    headers: { Authorization: `Bearer ${auth.token}` },
  })
  employees.value = res.data.map((emp) => ({
    ...emp,
    bonus: emp.bonus || 0,
    deduction_amount: emp.deduction_amount || 0,
    deduction_reason: emp.deduction_reason || '',
  }))
}

// Update salary
const updateSalary = async (employee) => {
  const newSalary = employee.base_salary + (employee.bonus || 0) - (employee.deduction_amount || 0)
  const result = await Swal.fire({
    title: '🎉 Success!',
    text: 'Salary Updated Successfully',
    confirmButtonColor: '#3085d6',
  })

  if (!result.isConfirmed) return

  await axios.put(
    `http://127.0.0.1:8000/api/employees/${employee.id}/salary`,
    { salary: newSalary },
    { headers: { Authorization: `Bearer ${auth.token}` } },
  )

  await loadDashboard()
  Swal.fire('Updated!', 'Employee salary has been updated successfully.', 'success')
}

// Delete employee
const deleteEmployee = async (id) => {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: 'You want to delete this employee',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes',
  })

  if (!result.isConfirmed) return

  await axios.delete(`http://127.0.0.1:8000/api/employees/${id}`, {
    headers: { Authorization: `Bearer ${auth.token}` },
  })

  employees.value = employees.value.filter((e) => e.id !== id)
  await loadDashboard()

  Swal.fire('Deleted!', 'Employee has been removed.', 'success')
}

// Generate next month salary
const generateNextMonthSalary = async (id) => {
  try {
    const res = await axios.post(
      `http://127.0.0.1:8000/api/employees/${id}/generate-salary`,
      {},
      { headers: { Authorization: `Bearer ${auth.token}` } },
    )

    if (res.data.success || res.status === 200) {
      alert('Next month salary generated successfully!')
      await loadEmployees()
    } else {
      alert(`Something went wrong: ${res.data.message || 'Unknown error'}`)
    }
  } catch (error) {
    console.error('Error generating salary:', error)

    if (error.response) {
      const msg =
        error.response.data.message ||
        (error.response.data.errors
          ? Object.values(error.response.data.errors).flat().join(', ')
          : 'Server error')
      alert(`Error: ${error.response.status} - ${msg}`)
    } else if (error.request) {
      alert('No response from server. Please check your network.')
    } else {
      alert(`Error: ${error.message}`)
    }
  }
}
</script>

<style scoped>
.three-dot-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.three-dot-btn span {
  width: 3px;
  height: 3px;
  background: #333;
  /* border-radius: 50%; */
  /* display: block; */
  margin-left: 15px;
}

/* Dropdown box */
.dropdown-wrapper {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 30px;
  right: 0;
  width: 200px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.15);
  border: #333 solid;
  padding: 8px 0;
  z-index: 20;
  overflow: hidden;
}

/* Animation */
.animated-dropdown {
  animation: fadeSlide 0.2s ease-out;
}

@keyframes fadeSlide {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Menu item */
.dropdown-item {
  width: 100%;
  padding: 10px 14px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
  color: #333;
  text-align: left;
  cursor: pointer;
  transition: 0.15s ease;
}

/* Hover effect */
.dropdown-item:hover {
  background: #f3f4f6;
  padding-left: 18px;
}

.password-btn {
  background: #0ea5e9;
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s;
}

.password-btn:hover {
  background: #0284c7;
  transform: scale(1.05);
}
.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.table-header h2 {
  color: #1e3a8a;
  margin-bottom: 20px;
  font-size: 25px;
  border-bottom: 2px solid #1e3a8a;
  display: inline-block;
  padding-bottom: 5px;
}

.mark-btn {
  background: #4f83f2;
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  cursor: pointer;
  transition: 0.3s ease;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);
}

.mark-btn:hover {
  background: #6074ab;
  transform: translateY(-2px);
}

/* here */
.admin-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2ff, #f0f9ff);
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e3a8a;
  color: white;
  padding: 18px 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 10px;
}

.header h1 {
  font-size: 1.8rem;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.logout-btn,
.create-btn {
  background: white;
  color: #1e3a8a;
  border: none;
  padding: 8px 18px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.logout-btn:hover,
.create-btn:hover {
  background: #ced8f8;
}

/* === Responsive Styles === */
@media (max-width: 768px) {
  .header {
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }

  .header h1 {
    font-size: 1.5rem;
  }

  .header-actions {
    justify-content: center;
    width: 100%;
  }

  .logout-btn,
  .create-btn {
    width: 100%;
    max-width: 250px;
  }
}

/* Stats */

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

/* Dashboard Stat Cards */
.card {
  position: relative;
  padding: 1.8rem;
  border-radius: 18px;
  background: linear-gradient(135deg, #1e3a8a, #3b82f6);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(30, 58, 138, 0.25);
  text-align: center;
  overflow: hidden;
  transition: all 0.3s ease;
}

/* Subtle overlay for glow effect */
.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card:hover::before {
  opacity: 1;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(30, 58, 138, 0.35);
}

.card h2 {
  font-size: 1rem;
  color: #dbeafe;
  font-weight: 600;
  margin-bottom: 10px;
}

.card p {
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
}

/* Subtle Icon Style */
.card-icon {
  font-size: 2rem;
  margin-bottom: 8px;
  opacity: 0.9;
}

/* Buttons */
.save-btn,
.delete-btn {
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
  font-weight: 600;
  color: white;
  transition: all 0.3s;
}
.save-btn {
  background: #3b82f6;
  margin-right: 4px;
}
.save-btn:hover {
  background: #2563eb;
  transform: scale(1.05);
}
.delete-btn {
  background: #ef4444;
}
.delete-btn:hover {
  background: #dc2626;
  transform: scale(1.05);
}
.actions-cell {
  display: flex;
  align-items: center;
  gap: 6px;
}

.save-btn,
.delete-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dropdown {
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-left: 6px;
}
.input {
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
  width: 90px;
}
.generate-btn {
  background: #8b5cf6;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}
.generate-btn:hover {
  background: #7c3aed;
  transform: scale(1.05);
}
.table-wrapper {
  width: 100%;
  overflow-x: auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.employee-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 950px;
}

.employee-table th,
.employee-table td {
  border: 1px solid #e2e8f0;
  padding: 10px;
  text-align: center;
  white-space: nowrap;
}

.employee-table th {
  background: #1e3a8a;
  color: white;
  font-weight: 600;
}

.employee-table tr:nth-child(even) {
  background: #f8fafc;
}

/* Inputs & dropdowns */
.table-input,
.dropdown {
  width: 100px;
  padding: 4px 6px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font-size: 0.85rem;
}

/* Actions cell */
.actions-cell {
  text-align: center;
}

.action-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 5px;
  align-content: center;
  align-items: center;
}

.action-buttons button {
  padding: 5px 8px;
  font-size: 0.8rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: 0.3s;
}

.save-btn {
  background: #22c55e;
  color: white;
}
.save-btn:hover {
  background: #16a34a;
}

.delete-btn {
  background: #ef4444;
  color: white;
}
.delete-btn:hover {
  background: #dc2626;
}

.generate-btn {
  background: #3b82f6;
  color: white;
}
.generate-btn:hover {
  background: #2563eb;
}

/* Responsive */
@media (max-width: 1024px) {
  .table-wrapper {
    overflow-x: auto;
  }
  .action-buttons button {
    padding: 4px 6px;
    font-size: 0.75rem;
  }

  /* new */
  .table-container {
    width: 100%;
    overflow-x: auto;
    background: white;
    border-radius: 10px;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.05);
    margin-top: 20px;
  }

  /* Table styling */
  .employee-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 1000px;
  }

  .employee-table th,
  .employee-table td {
    padding: 10px 14px;
    text-align: center;
    border-bottom: 1px solid #e5e7eb;
    white-space: nowrap;
  }

  .employee-table th {
    background: #1e3a8a;
    color: white;
    font-weight: 600;
    position: sticky;
    top: 0;
    z-index: 1;
  }

  .employee-table tr:nth-child(even) {
    background-color: #f9fafb;
  }

  .employee-table tr:hover {
    background-color: #eef2ff;
    transition: background 0.3s;
  }

  /* Inputs and dropdowns */
  .table-input,
  .dropdown {
    width: 120px;
    padding: 6px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 0.9rem;
  }

  /* Action buttons */
  .actions-cell {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  .action-btn {
    font-size: 1rem;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: 0.3s;
  }

  .save-btn:hover {
    color: #2563eb;
  }
  .delete-btn:hover {
    color: #dc2626;
  }
  .generate-btn:hover {
    color: #16a34a;
  }

  /* Responsive for smaller screens */
  @media (max-width: 900px) {
    .employee-table th,
    .employee-table td {
      font-size: 0.85rem;
      padding: 8px;
    }
  }
}
</style>
