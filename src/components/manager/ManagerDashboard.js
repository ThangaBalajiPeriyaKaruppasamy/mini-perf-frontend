
import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import { Container, Table, Button } from 'react-bootstrap';

export default function ManagerDashboard(){
  const [assignments, setAssignments] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const res = await api.get('/api/reviews/manager/assignments'); setAssignments(res.data || []); }catch(e){ console.warn(e); try{ const res2 = await api.get('/api/reviews/assignments/manager'); setAssignments(res2.data || []); }catch(e2){ console.error(e2);} } })(); }, []);

  return (
    <Container className="mt-3">
      <h4>Manager Dashboard</h4>
      <Table striped bordered>
        <thead><tr><th>Assignment ID</th><th>Employee</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{assignments.map(a => (<tr key={a.id}><td>{a.id}</td><td>{a.employeeName || a.employeeId}</td><td>{a.status}</td><td>{/* Action buttons: open feedback modal, etc. */}<Button size="sm">View</Button></td></tr>))}</tbody>
      </Table>
    </Container>
  );
}