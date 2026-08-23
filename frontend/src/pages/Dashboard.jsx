import { useEffect, useState } from 'react';
import { getDashboardStats } from '../api/dashboardApi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!stats) return <div style={{ padding: '30px' }}>Loading...</div>;

  const chartData = Object.entries(stats.employeesByDepartment || {}).map(([name, count]) => ({
    department: name,
    count,
  }));

  return (
    <div style={{ padding: '30px' }}>
      <h2>Admin Dashboard</h2>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', minWidth: '150px' }}>
          <h3>{stats.totalEmployees}</h3>
          <p>Total Employees</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', minWidth: '150px' }}>
          <h3>{stats.totalDepartments}</h3>
          <p>Total Departments</p>
        </div>
      </div>

      <h3>Employees by Department</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <XAxis dataKey="department" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>

      <h3 style={{ marginTop: '30px' }}>Recently Joined</h3>
      <ul>
        {stats.recentlyJoined?.map(emp => (
          <li key={emp.id}>{emp.firstName} {emp.lastName} — {emp.dateOfJoining} ({emp.departmentName})</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;