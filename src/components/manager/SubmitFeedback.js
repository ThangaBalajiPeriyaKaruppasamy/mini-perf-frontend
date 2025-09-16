
import React, { useState } from 'react';
import api from '../../api/api';
import { Modal, Button, Form } from 'react-bootstrap';

export default function SubmitFeedback({ assignmentId, show, onClose, onSubmitted }){
  const [payload, setPayload] = useState('{}');
  const submit = async (e) => { e?.preventDefault(); await api.post('/api/reviews/manager/submit', { assignmentId, payloadJson: payload }); onSubmitted?.(); onClose(); };
  return (
    <Modal show={show} onHide={onClose}><Modal.Header closeButton><Modal.Title>Manager Feedback</Modal.Title></Modal.Header><Modal.Body>
      <Form onSubmit={submit}><Form.Group><Form.Label>Payload JSON</Form.Label><Form.Control as="textarea" rows={8} value={payload} onChange={e=>setPayload(e.target.value)} /></Form.Group><Button type="submit">Submit</Button></Form>
    </Modal.Body></Modal>
  );
}