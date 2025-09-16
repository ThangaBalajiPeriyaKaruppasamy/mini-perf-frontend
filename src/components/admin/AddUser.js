import React, { useState, useContext } from 'react';
import api, { setAuthToken } from '../../api/api';
import { Form, Button, Modal } from 'react-bootstrap';
import { AuthContext } from '../../auth/AuthProvider';

export default function AddUser({ onCreated }) {
  const { profile } = useContext(AuthContext);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    role: 4,
    department: '',
    password: ''
  });
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);

    if (!profile?.token) {
      setErr('No token found. Please login again.');
      return;
    }

    try {
      // ensure the token is injected
      setAuthToken(profile.token);
      await api.post('/api/users', form);
      setShow(false);
      setForm({ fullName:'', email:'', role:4, department:'', password:'' });
      onCreated?.();
    } catch (ex) {
      console.error(ex);
      setErr(ex.response?.data || ex.message);
    }
  };

  return (
    <>
      <Button onClick={()=>setShow(true)}>Add User</Button>
      <Modal show={show} onHide={()=>setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {err && <div className="alert alert-danger">{JSON.stringify(err)}</div>}
          <Form onSubmit={submit}>
            <Form.Group className="mb-2">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                value={form.fullName}
                onChange={e => setForm({...form, fullName:e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                value={form.email}
                onChange={e => setForm({...form, email:e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={form.role}
                onChange={e => setForm({...form, role:Number(e.target.value)})}
              >
                <option value={1}>Admin</option>
                <option value={2}>HR</option>
                <option value={3}>Manager</option>
                <option value={4}>Employee</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Department</Form.Label>
              <Form.Control
                value={form.department}
                onChange={e => setForm({...form, department:e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={form.password}
                onChange={e => setForm({...form, password:e.target.value})}
                required
              />
            </Form.Group>
            <Button type="submit">Create</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}
