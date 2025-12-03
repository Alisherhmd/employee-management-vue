import { defineStore } from "pinia";
import axios from "axios";
import router from "../router";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: JSON.parse(localStorage.getItem("user")) || null,
    token: localStorage.getItem("token") || null,
  }),

  actions: {
    async login(email, password) {
      try {
        const res = await axios.post("http://127.0.0.1:8000/api/login", {
          email,
          password,
        });

        this.token = res.data.token;
        this.user = res.data.user;

        //Save both token and user info
        localStorage.setItem("token", this.token);
        localStorage.setItem("user", JSON.stringify(this.user));

        axios.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;

        //Redirect by role
        if (this.user.role === "admin") router.push("/admin");
        else router.push("/employee");
      } catch (error) { 
        console.error("❌ Login failed:", error.response?.data || error.message);
        alert("❌Incorrect Email or Password.");
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      delete axios.defaults.headers.common["Authorization"];
      router.push("/login");
    },
  },
});
