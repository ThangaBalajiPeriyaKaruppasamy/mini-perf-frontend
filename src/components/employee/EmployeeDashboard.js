
import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import { Container, Table, Button } from 'react-bootstrap';

export default function EmployeeDashboard(){
  const [data, setData] = useState(null);
  useEffect(()=>{ (async()=>{ try{ const res = await api.get('/api/dashboard/employee/me'); setData(res.data); }catch(e){ console.error(e);} })(); }, []);
  return (
    <Container className="mt-3">
      <h4>Employee Dashboard</h4>
      {data ? (
        <div>
          <p><strong>{data.employeeName}</strong></p>
          <Table striped bordered>
            <thead><tr><th>Date</th><th>Score</th><th>Grade</th></tr></thead>
            <tbody>{(data.scores||[]).map((s, idx)=> (<tr key={idx}><td>{s.date}</td><td>{s.score}</td><td>{s.grade}</td></tr>))}</tbody>
          </Table>
        </div>
      ) : <div>Loading...</div>}
    </Container>
  );
}