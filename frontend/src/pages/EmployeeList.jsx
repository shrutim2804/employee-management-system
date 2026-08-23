import { useEffect, useState } from 'react';
import { getEmployees, deleteEmployee, createEmployee, updateEmployee } from '../api/employeeApi';
import { getDepartments } from '../api/departmentApi';
import { useAuth } from '../context/AuthContext';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    dateOfJoining: '', salary: '', departmentId: ''
  });

  const loadEmployees = async () => {
    try {
      const res = await getEmployees(search);
      setEmployees(res.data.content || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadEmployees();
    loadDepartments();
  }, [search]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, salary: Number(formData.salary), departmentId: Number(formData.departmentId) };
    try {
      if (editingId) {
        await updateEmployee(editingId, payload);
      } else {
        await createEmployee(payload);
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ firstName: '', lastName: '', email: '', phone: '', dateOfJoining: '', salary: '', departmentId: '' });
      loadEmployees();
    } catch (err) {
      alert(err.response?.data || 'Something went wrong');
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({
      firstName: emp.firstName, lastName: emp.lastName, email: emp.email,
      phone: emp.phone, dateOfJoining: emp.dateOfJoining, salary: emp.salary,
      departmentId: departments.find(d => d.name === emp.departmentName)?.id || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await deleteEmployee(id);
      loadEmployees();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2>Employees</h2>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', width: '250px' }}
        />
        {isAdmin && (
          <button onClick={() => { setShowForm(true); setEditingId(null); }}>+ Add Employee</button>
        )}
      </div>

      {showForm && isAdmin && (
        <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
          <h3>{editingId ? 'Edit' : 'Add'} Employee</h3>
          <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required style={{ margin: '5px', padding: '6px' }} />
          <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required style={{ margin: '5px', padding: '6px' }} />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={{ margin: '5px', padding: '6px' }} />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} style={{ margin: '5px', padding: '6px' }} />
          <input name="dateOfJoining" type="date" value={formData.dateOfJoining} onChange={handleChange} required style={{ margin: '5px', padding: '6px' }} />
          <input name="salary" type="number" placeholder="Salary" value={formData.salary} onChange={handleChange} required style={{ margin: '5px', padding: '6px' }} />
          <select name="departmentId" value={formData.departmentId} onChange={handleChange} required style={{ margin: '5px', padding: '6px' }}>
            <option value="">Select Department</option>
            {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <br />
          <button type="submit" style={{ marginTop: '10px' }}>{editingId ? 'Update' : 'Create'}</button>
          <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} style={{ marginTop: '10px', marginLeft: '10px' }}>Cancel</button>
        </form>
      )}

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Joining Date</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.firstName} {emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.phone}</td>
              <td>{emp.departmentName}</td>
              <td>{emp.salary}</td>
              <td>{emp.dateOfJoining}</td>
              {isAdmin && (
                <td>
                  <button onClick={() => handleEdit(emp)}>Edit</button>
                  <button onClick={() => handleDelete(emp.id)} style={{ marginLeft: '5px' }}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;