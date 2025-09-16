
import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import { Button, Form, Container } from 'react-bootstrap';

export default function AssignManagersToHR(){
  const [hrs, setHrs] = useState([]);
  const [managers, setManagers] = useState([]);
  const [form, setForm] = useState({ hrId:'', managerIds:[] });

  useEffect(()=>{ (async()=>{ try{ const r1 = await api.get('/api/users?role=2'); const r2 = await api.get('/api/users?role=3'); setHrs(r1.data || []); setManagers(r2.data || []); }catch(e){console.error(e);} })(); }, []);

  const submit = async (e) => { e.preventDefault(); await api.post('/api/hierarchy/assign-managers-to-hr', form); alert('Assigned'); };

  const toggleManager = (id)=>{
    setForm(s=>({ ...s, managerIds: s.managerIds.includes(id) ? s.managerIds.filter(x=>x!==id) : [...s.managerIds, id] }));
  };

  return (
    <Container className="mt-3">
      <h5>Assign Managers to HR</h5>
      <Form onSubmit={submit}>
        <Form.Select className="mb-2" value={form.hrId} onChange={e=>setForm({...form, hrId:Number(e.target.value)})} required>
          <option value="">Select HR</option>
          {hrs.map(h=> <option key={h.id} value={h.id}>{h.fullName}</option>)}
        </Form.Select>
        <div className="mb-2">
          {managers.map(m=> (
            <Form.Check key={m.id} type="checkbox" label={m.fullName} checked={form.managerIds.includes(m.id)} onChange={()=>toggleManager(m.id)} />
          ))}
        </div>
        <Button type="submit">Assign</Button>
      </Form>
    </Container>
  );
}