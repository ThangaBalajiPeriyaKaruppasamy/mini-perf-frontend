
import React, { useState } from 'react';
import api from '../../api/api';
import { Modal, Button, Form } from 'react-bootstrap';

export default function CreateTemplate({ onCreated }){
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');
  const [schema, setSchema] = useState('{"fields":[]}');
  const [isActive, setIsActive] = useState(true);

  const submit = async (e) => {
    e?.preventDefault();
    await api.post('/api/templates', { name, jsonSchema: schema, isActive });
    setShow(false); setName(''); setSchema('{"fields":[]}'); onCreated?.();
  };

  return (
    <>
      <Button onClick={()=>setShow(true)}>Create Template</Button>
      <Modal show={show} onHide={()=>setShow(false)} size="lg">
        <Modal.Header closeButton><Modal.Title>Create Template</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={submit}>
            <Form.Group className="mb-2"><Form.Label>Name</Form.Label><Form.Control value={name} onChange={e=>setName(e.target.value)} required /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>JSON Schema (raw)</Form.Label><Form.Control as="textarea" rows={8} value={schema} onChange={e=>setSchema(e.target.value)} /></Form.Group>
            <Form.Check className="mb-2" label="Active" checked={isActive} onChange={e=>setIsActive(e.target.checked)} />
            <Button type="submit">Save</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}