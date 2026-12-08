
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
              name: "${name}"
              email: "${email}"
              role: "${role}"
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

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="App">
      <h1>Employee Management</h1>

      <h2>Add Employee</h2>

      <form onSubmit={addEmployee}>
        <input
          placeholder="Employee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <button type="submit">Add Employee</button>
      </form>

      <p>{message}</p>

      <h2>Employee List</h2>

      {employees.map((employee) => (
        <div className="employee" key={employee.id}>
          <p><strong>{employee.name}</strong></p>
          <p>{employee.email}</p>
          <p>{employee.role}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
