
import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import { Container, Table, Button } from 'react-bootstrap';
import CreateTemplate from './CreateTemplate';

export default function Templates(){
  const [templates, setTemplates] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const res = await api.get('/api/templates'); setTemplates(res.data || []); }catch(e){console.error(e);} })(); }, []);
  return (
    <Container className="mt-3">
      <h4>Templates</h4>
      <CreateTemplate onCreated={async ()=>{ const r=await api.get('/api/templates'); setTemplates(r.data || []); }} />
      <Table striped bordered hover className="mt-2">
        <thead><tr><th>ID</th><th>Name</th><th>Active</th><th>CreatedAt</th></tr></thead>
        <tbody>{templates.map(t=> (<tr key={t.id}><td>{t.id}</td><td>{t.name}</td><td>{String(t.isActive)}</td><td>{t.createdAt}</td></tr>))}</tbody>
      </Table>
    </Container>
  );
}