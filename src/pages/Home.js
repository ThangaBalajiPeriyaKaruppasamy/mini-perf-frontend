
import React, { useContext } from 'react';
import { Container } from 'react-bootstrap';
import { AuthContext } from '../auth/AuthProvider';

export default function Home(){
  const { profile } = useContext(AuthContext);
  return (
    <Container className="mt-3">
      <h3>Welcome{profile ? `, ${profile.fullName || ''}` : ''}</h3>
      <p>Use the navigation to access your role-specific pages. The frontend integrates with your ASP.NET Core API.</p>
    </Container>
  );
}