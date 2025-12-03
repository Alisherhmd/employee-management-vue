<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Manage Payrolls</h1>
      <button
        @click="auth.logout()"
        class="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>

    <!-- Add Payroll -->
    <div class="bg-white p-6 rounded shadow mb-8">
      <h2 class="text-lg font-semibold mb-4">Add Payroll</h2>
      <form @submit.prevent="addPayroll" class="grid grid-cols-3 gap-4">
        <select v-model="payrollForm.employee_id" class="border p-2 rounded">
          <option disabled value="">Select Employee</option>
          <option v-for="emp in employees" :key="emp.id" :value="emp.id">
            {{ emp.user.name }}
          </option>
        </select>
        <input
          v-model="payrollForm.amount"
          type="number"
          placeholder="Amount"
          class="border p-2 rounded"
          required
        />
        <input
          v-model="payrollForm.month"
          type="date"
          class="border p-2 rounded"
          required
        />
        <button
          class="col-span-3 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Add Payroll
        </button>
      </form>
    </div>

    <!-- Payroll List -->
    <h2 class="text-xl font-semibold mb-4">Payroll List</h2>
    <table class="w-full table-auto border">
      <thead>
        <tr class="bg-gray-200">
          <th class="p-2">Employee</th>
          <th class="p-2">Amount</th>
          <th class="p-2">Month</th>
          <th class="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pay in payrolls" :key="pay.id" class="border-t">
          <td class="p-2">{{ pay.employee.user.name }}</td>
          <td class="p-2">{{ pay.amount }}</td>
          <td class="p-2">{{ pay.month }}</td>
          <td class="p-2">
            <button
              @click="deletePayroll(pay.id)"
              class="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useAuthStore } from "../stores/auth";

const payrolls = ref([]);
const employees = ref([]);
const payrollForm = ref({ employee_id: "", amount: "", month: "" });
const auth = useAuthStore();

const loadPayrolls = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/payrolls");
  payrolls.value = res.data;
};

const loadEmployees = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/employees");
  employees.value = res.data;
};

const addPayroll = async () => {
  await axios.post("http://127.0.0.1:8000/api/payrolls", payrollForm.value);
  payrollForm.value = { employee_id: "", amount: "", month: "" };
  loadPayrolls();
};

const deletePayroll = async (id) => {
  await axios.delete(`http://127.0.0.1:8000/api/payrolls/${id}`);
  loadPayrolls();
};

onMounted(() => {
  loadPayrolls();
  loadEmployees();
});
</script>
