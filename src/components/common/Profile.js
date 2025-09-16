
import React, { useContext } from 'react';
import { AuthContext } from '../../auth/AuthProvider';
import { Container } from 'react-bootstrap';

export default function Profile(){
  const { profile } = useContext(AuthContext);
  return (
    <Container className="mt-3">
      <h4>Profile</h4>
      <pre>{JSON.stringify(profile, null, 2)}</pre>
    </Container>
  );
}