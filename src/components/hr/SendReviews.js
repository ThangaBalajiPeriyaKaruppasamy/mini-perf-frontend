import React, { useEffect, useState, useContext } from 'react';
import api, { setAuthToken } from '../../api/api';
import { Container, Form, Button } from 'react-bootstrap';
import { AuthContext } from '../../auth/AuthProvider';

export default function SendReviews() {
  const { profile } = useContext(AuthContext); // get logged-in user & token
  const [hrs, setHrs] = useState([]);
  const [managers, setManagers] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ hrId:'', managerId:'', templateId:'', employeeIds:[] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.token) return; // do nothing if no token

    setAuthToken(profile.token); // set token globally for api

    const fetchData = async () => {
      try {
        const [hrRes, mgrRes, tmplRes, empRes] = await Promise.all([
          api.get('/api/users?role=2'), // HRs
          api.get('/api/users?role=3'), // Managers
          api.get('/api/templates'),     // Templates
          api.get('/api/users?role=4'), // Employees
        ]);
        setHrs(hrRes.data || []);
        setManagers(mgrRes.data || []);
        setTemplates(tmplRes.data || []);
        setEmployees(empRes.data || []);
      } catch (err) {
        console.error('Error fetching data:', err.response || err);
        alert('Failed to load data. Check console.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [profile]);

  const toggleEmployee = (id) =>
    setForm(f => ({
      ...f,
      employeeIds: f.employeeIds.includes(id)
        ? f.employeeIds.filter(x => x !== id)
        : [...f.employeeIds, id]
    }));

  const submit = async (e) => {
    e.preventDefault();
    if (!profile?.token) return alert('Not authenticated');

    try {
      const res = await api.post('/api/reviews/send', form);
      alert('Sent: ' + JSON.stringify(res.data));
      setForm({ hrId:'', managerId:'', templateId:'', employeeIds:[] });
    } catch (err) {
      console.error('Error sending review:', err.response || err);
      alert('Failed to send review. Check console.');
    }
  };

  if (loading) return <Container className="mt-3">Loading...</Container>;

  return (
    <Container className="mt-3">
      <h5>Send Reviews</h5>
      <Form onSubmit={submit}>
        <Form.Select className="mb-2" value={form.hrId} onChange={e=>setForm({...form, hrId:Number(e.target.value)})} required>
          <option value="">Pick HR</option>
          {hrs.map(h=> <option key={h.id} value={h.id}>{h.fullName}</option>)}
        </Form.Select>

        <Form.Select className="mb-2" value={form.managerId} onChange={e=>setForm({...form, managerId:Number(e.target.value)})} required>
          <option value="">Pick Manager</option>
          {managers.map(m=> <option key={m.id} value={m.id}>{m.fullName}</option>)}
        </Form.Select>

        <Form.Select className="mb-2" value={form.templateId} onChange={e=>setForm({...form, templateId:Number(e.target.value)})} required>
          <option value="">Pick Template</option>
          {templates.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
        </Form.Select>

        <div className="mb-2">
          {employees.map(emp => (
            <Form.Check
              key={emp.id}
              type="checkbox"
              label={emp.fullName}
              checked={form.employeeIds.includes(emp.id)}
              onChange={() => toggleEmployee(emp.id)}
            />
          ))}
        </div>

        <Button type="submit">Send</Button>
      </Form>
    </Container>
  );
}
