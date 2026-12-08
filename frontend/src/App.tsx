
import { useEffect, useState } from "react";
import "./App.css";

type Employee = {
  id: string;
  name: string;
  email: string;
  role: string;
};

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("Loading employees...");

  const API = "https://d4pv47tdhzlbi.cloudfront.net/";

  async function loadEmployees() {
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `query {
            employees {
              id
              name
              email
              role
            }
          }`
        })
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      setEmployees(result.data.employees);
      setMessage("");
    } catch (error) {
      setMessage("Unable to connect to GraphQL server.");
    }
  }

  async function addEmployee(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `mutation {
            addEmployee(
              name: ${JSON.stringify(name)}
              email: ${JSON.stringify(email)}
              role: ${JSON.stringify(role)}
            ) {
              id
              name
              email
              role
            }
          }`
        })
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      setName("");
      setEmail("");
      setRole("");
      setMessage("Employee added successfully!");
      await loadEmployees();
    } catch (error) {
      setMessage("Unable to add employee.");
    }
  }

  async function updateEmployee(e: React.FormEvent) {
    e.preventDefault();

    if (!editingId) return;

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `mutation {
            updateEmployee(
              id: ${JSON.stringify(editingId)}
              name: ${JSON.stringify(name)}
            ) {
              id
              name
              email
              role
            }
          }`
        })
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      setEditingId(null);
      setName("");
      setMessage("Employee updated successfully!");
      await loadEmployees();
    } catch (error) {
      setMessage("Unable to update employee.");
    }
  }

  function editEmployee(employee: Employee) {
    setEditingId(employee.id);
    setName(employee.name);
    setMessage("Edit employee name and click Update.");
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setMessage("");
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="App">
      <h1>Employee Management</h1>

      <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={editingId ? updateEmployee : addEmployee}>
        <input
          placeholder="Employee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {!editingId && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              placeholder="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </>
        )}

        <button type="submit">
          {editingId ? "Update Employee" : "Add Employee"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <p>{message}</p>

      <h2>Employee List</h2>

      {employees.map((employee) => (
        <div className="employee" key={employee.id}>
          <p><strong>{employee.name}</strong></p>
          <p>{employee.email}</p>
          <p>{employee.role}</p>
          <button type="button" onClick={() => editEmployee(employee)}>
            Edit
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
