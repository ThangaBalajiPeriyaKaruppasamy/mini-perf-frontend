
import React, { useState } from 'react';
import api from '../../api/api';
import { Container, Form, Button, Alert } from 'react-bootstrap';

export default function ChangePassword(){
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault(); setStatus(null);
    try{ await api.post('/api/password/change', { currentPassword, newPassword }); setStatus({ ok: true, msg: 'Password changed' }); }
    catch(err){ setStatus({ ok:false, msg: err.response?.data || err.message }); }
  };

  return (
    <Container className="mt-3">
      <h5>Change Password</h5>
      {status && <Alert variant={status.ok? 'success':'danger'}>{JSON.stringify(status.msg)}</Alert>}
      <Form onSubmit={submit}>
        <Form.Group className="mb-2"><Form.Label>Current Password</Form.Label><Form.Control type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} required /></Form.Group>
        <Form.Group className="mb-2"><Form.Label>New Password</Form.Label><Form.Control type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} required /></Form.Group>
        <Button type="submit">Change</Button>
      </Form>
    </Container>
  );
}