
import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import API from "./services/api";
import { useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

function Dashboard() {
  const { user, logout, updateProfile } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [profileEditing, setProfileEditing] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileForm, setProfileForm] = useState({
    username: "",
    email: "",
  });

  // Mobile sidebar
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dark Mode / Light Mode
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("employify-theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem(
      "employify-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  useEffect(() => {
    setProfileForm({
      username: user?.username || user?.name || "",
      email: user?.email || "",
    });
  }, [user]);

  const emptyForm = {
    name: "",
    email: "",
    department: "Engineering",
    role: "",
    salary: "",
    date: "",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);

  // Sidebar menu items
  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Employees", icon: "♙" },
    { name: "Departments", icon: "▤" },
    { name: "Reports", icon: "▥" },
    { name: "Profile", icon: "◉" },
  ];

  // Fetch employees from MongoDB
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/employees");
      setEmployees(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load employees. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Search employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      `${employee.name} ${employee.email} ${employee.department} ${employee.role}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [employees, search]);

  // Dashboard statistics
  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const departmentCount = new Set(
    employees.map((employee) => employee.department)
  ).size;

  const payroll = employees.reduce(
    (total, employee) =>
      total + Number(employee.salary || 0),
    0
  );

  // Open Add Employee modal
  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setShowModal(true);
  };

  // Open Edit Employee modal
  const openEditModal = (employee) => {
    setEditingId(employee._id);

    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      role: employee.role,
      salary: employee.salary,
      date: employee.joinDate
        ? new Date(employee.joinDate).toISOString().split("T")[0]
        : "",
      status: employee.status || "Active",
    });

    setError("");
    setShowModal(true);
  };

  // Add or Update Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const employeeData = {
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department,
        role: form.role.trim(),
        salary: Number(form.salary),
        joinDate: form.date,
        status: form.status,
      };

      if (editingId) {
        await API.put(`/employees/${editingId}`, employeeData);
        setSuccess("Employee updated successfully!");
      } else {
        await API.post("/employees", employeeData);
        setSuccess("Employee added successfully!");
      }

      setShowModal(false);
      setForm({ ...emptyForm });
      await fetchEmployees();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Employee
  const deleteEmployee = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/employees/${id}`);
      setSuccess("Employee deleted successfully!");

      await fetchEmployees();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete employee."
      );
    }
  };

  // Close mobile sidebar
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setProfileSaving(true);
      await updateProfile({
        username: profileForm.username.trim(),
        email: profileForm.email.trim(),
      });
      setProfileEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update profile. Please try again."
      );
    } finally {
      setProfileSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 md:flex">

      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* RESPONSIVE SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-y-auto
          bg-white text-slate-800
          dark:bg-slate-950 dark:text-white
          shadow-2xl dark:shadow-none
          transition-transform duration-300 ease-in-out
          md:translate-x-0 md:shadow-none
          ${
            mobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
      >

        {/* SIDEBAR LOGO */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-6 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-xl font-bold text-white">
              E
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white">
                Employify
              </h1>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Management Portal
              </p>
            </div>
          </div>

          {/* MOBILE CLOSE BUTTON */}
          <button
            type="button"
            onClick={closeMobileMenu}
            className="rounded-lg px-3 py-2 text-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* SIDEBAR NAVIGATION */}
        <div className="flex-1 px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-500">
            Main Menu
          </p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActiveMenu(item.name);
                setSearch("");
                setError("");
                setSuccess("");
                closeMobileMenu();
              }}
              className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                activeMenu === item.name
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/20"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveMenu("Profile");
            closeMobileMenu();
          }}
          className="m-4 mt-auto flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
            {(user?.username || user?.name || user?.email || "A")
              .charAt(0)
              .toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
              {user?.username || user?.name || "Administrator"}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              View my profile
            </p>
          </div>
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 md:ml-64">

        {/* NAVBAR */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-700 dark:bg-slate-900 sm:px-5 md:px-8">

          <div className="flex min-w-0 items-center gap-3">

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 md:hidden"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              ☰
            </button>

            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                {activeMenu}
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Home / {activeMenu}
              </p>
            </div>
          </div>

          {/* USER DETAILS, THEME TOGGLE AND LOGOUT */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden text-right sm:block">
              <p className="max-w-40 truncate text-sm font-semibold text-slate-800 dark:text-white">
                {user?.username || user?.name || "Admin"}
              </p>
              <p className="max-w-40 truncate text-xs text-slate-500 dark:text-slate-400">
                {user?.email || "Administrator"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveMenu("Profile")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold uppercase text-indigo-700 ring-2 ring-white dark:bg-indigo-950 dark:text-indigo-300 dark:ring-slate-900"
              title="Open my profile"
              aria-label="Open my profile"
            >
              {(user?.username || user?.name || user?.email || "A")
                .charAt(0)
                .toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((previous) => !previous)}
              className="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 sm:px-4"
              aria-label="Toggle dark and light mode"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <span>{darkMode ? "☀️" : "🌙"}</span>
              <span className="hidden lg:inline">
                {darkMode ? "Light Mode" : "Dark Mode"}
              </span>
            </button>

            <button
              type="button"
              onClick={logout}
              className="flex h-10 shrink-0 items-center gap-2 rounded-xl bg-red-50 px-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 dark:bg-red-950/60 dark:text-red-300 dark:hover:bg-red-950 sm:px-4"
              title="Logout"
            >
              <span>↪</span>
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="p-4 sm:p-5 md:p-8">

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="mb-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              {success}
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
              {error}
              <button
                onClick={() => setError("")}
                className="ml-3 font-bold"
              >
                ×
              </button>
            </div>
          )}

          {/* DASHBOARD */}
          {activeMenu === "Dashboard" && (
            <>
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Welcome back, {user?.username || user?.name || "Admin"}! 👋
                  </h1>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Here's what's happening with your workforce today.
                  </p>
                </div>

                <button
                  onClick={openAddModal}
                  className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
                >
                  + Add Employee
                </button>
              </div>

              {/* DASHBOARD CARDS */}
              <div className="dashboard-stats mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Employees"
                  value={employees.length}
                  icon="♙"
                  color="bg-indigo-100 text-indigo-600"
                  detail="Registered employees"
                />

                <StatCard
                  title="Active Employees"
                  value={activeCount}
                  icon="✓"
                  color="bg-emerald-100 text-emerald-600"
                  detail="Currently active"
                />

                <StatCard
                  title="Departments"
                  value={departmentCount}
                  icon="▤"
                  color="bg-amber-100 text-amber-600"
                  detail="Unique departments"
                />

                <StatCard
                  title="Monthly Payroll"
                  value={money(payroll)}
                  icon="₹"
                  color="bg-purple-100 text-purple-600"
                  detail="Total monthly salary"
                />
              </div>

              {/* WELCOME CARD */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Welcome to Employify
                </h2>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Use the Employees menu to manage your team members.
                  Visit Departments to view department-wise employees
                  and Reports to see workforce statistics.
                </p>

                <button
                  onClick={() => setActiveMenu("Employees")}
                  className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  View Employees →
                </button>
              </div>
            </>
          )}

          {/* EMPLOYEES PAGE */}
          {activeMenu === "Employees" && (
            <>
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Employee Management
                  </h1>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Add, search, edit and manage your employees.
                  </p>
                </div>

                <button
                  onClick={openAddModal}
                  className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  + Add Employee
                </button>
              </div>

              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 dark:border-slate-700 md:p-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Employee Directory
                    </h2>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Manage and organize your team members.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-72">
                    <span className="absolute left-3 top-3 text-slate-400">
                      ⌕
                    </span>

                    <input
                      type="text"
                      placeholder="Search employees..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[850px] text-left">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                      <tr>
                        <th className="px-6 py-4">Employee</th>
                        <th className="px-6 py-4">Department</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Salary</th>
                        <th className="px-6 py-4">Join Date</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                      {loading ? (
                        <tr>
                          <td colSpan="7" className="px-6 py-12 text-center">
                            Loading employees...
                          </td>
                        </tr>
                      ) : (
                        filteredEmployees.map((employee) => (
                          <tr
                            key={employee._id}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            <td className="px-6 py-4">
                              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                {employee.name}
                              </p>

                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {employee.email}
                              </p>
                            </td>

                            <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">
                              {employee.department}
                            </td>

                            <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">
                              {employee.role}
                            </td>

                            <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">
                              {money(employee.salary)}
                            </td>

                            <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">
                              {employee.joinDate
                                ? new Date(employee.joinDate).toLocaleDateString("en-IN")
                                : "-"}
                            </td>

                            <td className="px-6 py-4">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                  employee.status === "Active"
                                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                                    : "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                                }`}
                              >
                                {employee.status}
                              </span>
                            </td>

                            <td className="px-6 py-4">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => openEditModal(employee)}
                                  className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
                                >
                                  Edit
                                </button>

                                <button
                                  onClick={() => deleteEmployee(employee._id)}
                                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100 dark:bg-red-950 dark:text-red-300"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}

                      {!loading && filteredEmployees.length === 0 && (
                        <tr>
                          <td
                            colSpan="7"
                            className="px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400"
                          >
                            No employees found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  Showing {filteredEmployees.length} of {employees.length} employees
                </div>
              </section>
            </>
          )}

          {/* DEPARTMENTS PAGE */}
          {activeMenu === "Departments" && (
            <DepartmentsPage
              employees={employees}
              loading={loading}
            />
          )}

          {/* REPORTS PAGE */}
          {activeMenu === "Reports" && (
            <ReportsPage
              employees={employees}
              loading={loading}
            />
          )}

          {/* PROFILE PAGE */}
          {activeMenu === "Profile" && (
            <section>
              <div className="mb-6">
                <p className="mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  Account settings
                </p>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  My Profile
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  View and update your personal account details.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <div className="relative h-32 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500">
                  <div className="absolute -bottom-12 left-6 sm:left-8">
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-slate-900 text-3xl font-bold text-white shadow-xl dark:border-slate-900">
                      {(user?.username || user?.name || user?.email || "A")
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-7 pt-16 sm:px-8">
                  <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {user?.username || user?.name || "Administrator"}
                      </h2>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {user?.email || "No email address"}
                      </p>
                    </div>

                    {!profileEditing && (
                      <button
                        type="button"
                        onClick={() => {
                          setError("");
                          setSuccess("");
                          setProfileEditing(true);
                        }}
                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
                      >
                        Edit Profile
                      </button>
                    )}
                  </div>

                  {profileEditing ? (
                    <form onSubmit={handleProfileSubmit} className="max-w-2xl">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField label="Username">
                          <input
                            required
                            minLength={3}
                            value={profileForm.username}
                            onChange={(e) =>
                              setProfileForm({
                                ...profileForm,
                                username: e.target.value,
                              })
                            }
                            className="form-input"
                          />
                        </FormField>

                        <FormField label="Email Address">
                          <input
                            type="email"
                            required
                            value={profileForm.email}
                            onChange={(e) =>
                              setProfileForm({
                                ...profileForm,
                                email: e.target.value,
                              })
                            }
                            className="form-input"
                          />
                        </FormField>
                      </div>

                      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 dark:border-slate-700 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileEditing(false);
                            setProfileForm({
                              username: user?.username || user?.name || "",
                              email: user?.email || "",
                            });
                            setError("");
                          }}
                          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={profileSaving}
                          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                        >
                          {profileSaving ? "Saving..." : "Save Changes"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950/40">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Username
                        </p>
                        <p className="mt-2 font-semibold text-slate-800 dark:text-slate-100">
                          {user?.username || user?.name || "Not set"}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950/40">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Email address
                        </p>
                        <p className="mt-2 break-all font-semibold text-slate-800 dark:text-slate-100">
                          {user?.email || "Not set"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          <p className="mt-7 text-center text-xs text-slate-400">
            © 2026 Employify. Employee Management System.
          </p>
        </div>
      </main>

      {/* ADD / EDIT EMPLOYEE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {editingId ? "Edit Employee" : "Add New Employee"}
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Enter the employee information below.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg px-3 py-2 text-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <FormField label="Full Name">
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter full name"
                  className="form-input"
                />
              </FormField>

              <FormField label="Email Address">
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="Enter email address"
                  className="form-input"
                />
              </FormField>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Department">
                  <select
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    className="form-input"
                  >
                    <option>Engineering</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>HR</option>
                    <option>Finance</option>
                    <option>Sales</option>
                  </select>
                </FormField>

                <FormField label="Job Role">
                  <input
                    required
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value })
                    }
                    placeholder="Enter job role"
                    className="form-input"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Monthly Salary (₹)">
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.salary}
                    onChange={(e) =>
                      setForm({ ...form, salary: e.target.value })
                    }
                    placeholder="Enter salary"
                    className="form-input"
                  />
                </FormField>

                <FormField label="Joining Date">
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="form-input"
                  />
                </FormField>
              </div>

              <FormField label="Employee Status">
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="form-input"
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </FormField>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-300">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-700 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Save Changes"
                    : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// DEPARTMENTS PAGE
function DepartmentsPage({ employees, loading }) {
  const departmentNames = [
    ...new Set(
      employees
        .map((employee) => employee.department)
        .filter(Boolean)
    ),
  ].sort();

  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Departments
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          View employees organized by department.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          Loading department information...
        </div>
      ) : departmentNames.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          No department records available. Add an employee to get started.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {departmentNames.map((department) => {
            const members = employees.filter(
              (employee) => employee.department === department
            );

            const departmentPayroll = members.reduce(
              (total, employee) =>
                total + Number(employee.salary || 0),
              0
            );

            return (
              <div
                key={department}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {department}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Department
                    </p>
                  </div>

                  <span className="rounded-xl bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                    {members.length}{" "}
                    {members.length === 1 ? "employee" : "employees"}
                  </span>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-700">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Monthly Payroll
                  </p>

                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {money(departmentPayroll)}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Team Members
                  </h3>

                  {members.map((employee) => (
                    <div
                      key={employee._id}
                      className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm last:border-0 last:pb-0 dark:border-slate-700"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800 dark:text-slate-100">
                          {employee.name}
                        </p>

                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {employee.role}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          employee.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {employee.status || "Active"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// REPORTS PAGE
function ReportsPage({ employees, loading }) {
  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const onLeaveCount = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  const totalPayroll = employees.reduce(
    (total, employee) =>
      total + Number(employee.salary || 0),
    0
  );

  const departmentCounts = employees.reduce((result, employee) => {
    const department = employee.department || "Unassigned";
    result[department] = (result[department] || 0) + 1;
    return result;
  }, {});

  const percentage = (count) =>
    employees.length
      ? Math.round((count / employees.length) * 100)
      : 0;

  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Reports
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Workforce status, department distribution and payroll summary.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          Loading reports...
        </div>
      ) : (
        <>
          <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Employees"
              value={employees.length}
              icon="♙"
              color="bg-indigo-100 text-indigo-600"
              detail="All registered employees"
            />

            <StatCard
              title="Active Employees"
              value={activeCount}
              icon="✓"
              color="bg-emerald-100 text-emerald-600"
              detail="Currently active"
            />

            <StatCard
              title="Employees on Leave"
              value={onLeaveCount}
              icon="◷"
              color="bg-amber-100 text-amber-600"
              detail="Currently on leave"
            />

            <StatCard
              title="Monthly Payroll"
              value={money(totalPayroll)}
              icon="₹"
              color="bg-purple-100 text-purple-600"
              detail="Total monthly salary"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            {/* EMPLOYEE STATUS REPORT */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
                Employee Status Report
              </h2>

              {[
                {
                  name: "Active",
                  count: activeCount,
                  color: "bg-emerald-500",
                },
                {
                  name: "On Leave",
                  count: onLeaveCount,
                  color: "bg-amber-500",
                },
              ].map((item) => (
                <div key={item.name} className="mb-5 last:mb-0">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {item.name}
                    </span>

                    <span className="text-slate-500 dark:text-slate-400">
                      {item.count} ({percentage(item.count)}%)
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{
                        width: `${percentage(item.count)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}

              {employees.length === 0 && (
                <p className="mt-4 text-sm text-slate-400">
                  No employee data available.
                </p>
              )}
            </div>

            {/* DEPARTMENT REPORT */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">
                Department Report
              </h2>

              {Object.entries(departmentCounts).length === 0 ? (
                <p className="text-sm text-slate-400">
                  No department records available.
                </p>
              ) : (
                Object.entries(departmentCounts)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([name, count]) => (
                    <div
                      key={name}
                      className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 last:mb-0 last:border-0 last:pb-0 dark:border-slate-700"
                    >
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {name}
                      </span>

                      <span className="rounded-lg bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                        {count}{" "}
                        {count === 1 ? "employee" : "employees"}
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

// STATISTICS CARD
function StatCard({ title, value, icon, color, detail }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-bold ${color}`}
        >
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {detail}
      </p>
    </div>
  );
}

// FORM FIELD
function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </span>

      {children}
    </label>
  );
}

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public authentication pages */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
        }
      />
      <Route
        path="/register"
        element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />
        }
      />

      {/* Dashboard is available only after login */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* First visit: login page; authenticated visit: dashboard */}
      <Route
        path="/"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />

      {/* Unknown URLs return to the correct entry page */}
      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />
    </Routes>
  );
}

export default App;
