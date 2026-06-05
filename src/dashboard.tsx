import { useMemo, useState } from "react";
import EmployeeCard from "./employeecard";
import { employeeData } from "./data/employees";

type Employee = {
  id: number;
  name: string;
  role: string;
  department: string;
  status: string;
};

function Dashboard() {
  const [showEmployees, setShowEmployees] = useState(true);
  const employees = useMemo<Employee[]>(() => employeeData, []);
  const activeCount = employees.filter((employee) => employee.status === "Active").length;
  const inactiveCount = employees.length - activeCount;

  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <div>
          <h2>Employee Overview</h2>
          <p>Track your team, their roles, and current activity status.</p>
        </div>
        <button className="toggle-btn" onClick={() => setShowEmployees(!showEmployees)}>
          {showEmployees ? "Hide" : "Show"} Employees
        </button>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <strong>{employees.length}</strong>
          <span>Total employees</span>
        </div>
        <div className="summary-card">
          <strong>{activeCount}</strong>
          <span>Active</span>
        </div>
        <div className="summary-card">
          <strong>{inactiveCount}</strong>
          <span>Inactive</span>
        </div>
      </div>

      {showEmployees && (
        <div className="dashboard-grid">
          {employees.map((employee: Employee) => (
            <EmployeeCard
              key={employee.id}
              name={employee.name}
              role={employee.role}
              department={employee.department}
              status={employee.status}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Dashboard;