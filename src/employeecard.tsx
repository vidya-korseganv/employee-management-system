type EmployeeProps = {
  name: string;
  role: string;
  department: string;
  status: string;
};

function EmployeeCard({ name, role, department, status }: EmployeeProps) {
  return (
    <article className="employee-card">
      <div className="employee-card-header">
        <h3>{name}</h3>
        <span className={status === "Active" ? "status active" : "status inactive"}>
          {status === "Active" ? "🟢 Active" : "🔴 Inactive"}
        </span>
      </div>
      <p>{role}</p>
      <p>Department: {department}</p>
    </article>
  );
}

export default EmployeeCard;

