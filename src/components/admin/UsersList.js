import React, { useEffect, useState, useContext } from 'react';
import api, { setAuthToken } from '../../api/api';
import { Table, Container } from 'react-bootstrap';
import AddUser from './AddUser';
import { AuthContext } from '../../auth/AuthProvider';

export default function UsersList() {
  const { profile } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    if (!profile?.token) return;
    try {
      setAuthToken(profile.token); // inject token
      setLoading(true);
      const res = await api.get('/api/users');
      setUsers(res.data || []);
    } catch (e) {
      console.error("Failed to fetch users:", e.response?.status, e.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [profile]);

  return (
    <Container className="mt-3">
      <h4>Users</h4>
      <AddUser onCreated={fetchUsers} />
      <Table striped bordered hover className="mt-2">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>Status</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.fullName}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.department}</td>
              <td>{u.status}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}
