
import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import { Button, Form, Container } from 'react-bootstrap';

export default function AssignEmployeesToManager(){
  const [managers, setManagers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ managerId:'', employeeIds:[] });

  useEffect(()=>{ (async()=>{ try{ const r1 = await api.get('/api/users?role=3'); const r2 = await api.get('/api/users?role=4'); setManagers(r1.data || []); setEmployees(r2.data || []); }catch(e){console.error(e);} })(); }, []);

  const toggleEmployee = (id)=>{
    setForm(s=>({ ...s, employeeIds: s.employeeIds.includes(id) ? s.employeeIds.filter(x=>x!==id) : [...s.employeeIds, id] }));
  };

  const submit = async (e)=>{ e.preventDefault(); await api.post('/api/hierarchy/assign-employees-to-manager', form); alert('Assigned'); };

  return (
    <Container className="mt-3">
      <h5>Assign Employees to Manager</h5>
      <Form onSubmit={submit}>
        <Form.Select className="mb-2" value={form.managerId} onChange={e=>setForm({...form, managerId:Number(e.target.value)})} required>
          <option value="">Select Manager</option>
          {managers.map(m => <option key={m.id} value={m.id}>{m.fullName}</option>)}
        </Form.Select>
        <div className="mb-2">{employees.map(emp => (
          <Form.Check key={emp.id} type="checkbox" label={emp.fullName} checked={form.employeeIds.includes(emp.id)} onChange={()=>toggleEmployee(emp.id)} />
        ))}</div>
        <Button type="submit">Assign</Button>
      </Form>
    </Container>
  );
}