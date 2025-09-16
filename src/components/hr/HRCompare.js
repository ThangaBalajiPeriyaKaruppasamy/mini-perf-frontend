
import React, { useState } from 'react';
import api from '../../api/api';
import { Container, Button, Form, Table } from 'react-bootstrap';

export default function HRCompare(){
  const [employeeIdsStr, setEmployeeIdsStr] = useState('');
  const [result, setResult] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    const ids = employeeIdsStr.split(',').map(s=>Number(s.trim())).filter(Boolean);
    const res = await api.post('/api/dashboard/hr/compare', { employeeIds: ids });
    setResult(res.data);
  };

  return (
    <Container className="mt-3">
      <h5>Compare Employees</h5>
      <Form onSubmit={submit} className="mb-2">
        <Form.Control value={employeeIdsStr} onChange={e=>setEmployeeIdsStr(e.target.value)} placeholder="comma separated employee ids e.g. 5,6" />
        <Button className="mt-2" type="submit">Compare</Button>
      </Form>
      {result && <Table striped bordered><thead><tr><th>Employee</th><th>Average</th></tr></thead><tbody>{result.map(r=> (<tr key={r.employeeId}><td>{r.employeeName}</td><td>{r.averageScore}</td></tr>))}</tbody></Table>}
    </Container>
  );
}