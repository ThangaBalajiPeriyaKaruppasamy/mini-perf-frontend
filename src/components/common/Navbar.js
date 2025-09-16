import React, { useContext } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../auth/AuthProvider';
import ROLES from "../../constants/roles";

export default function AppNav() {
  const { profile, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="light" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/">MiniPerf</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>

            {/* Admin Links */}
            {profile?.role === ROLES.ADMIN && (
              <>
                <NavDropdown title="Admin" id="admin-dd">
                  <NavDropdown.Item as={Link} to="/admin/users">Manage Users</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/admin/assign-managers">Assign Managers to HR</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/admin/assign-employees">Assign Employees to Manager</NavDropdown.Item>
                </NavDropdown>
              </>
            )}

            {/* HR Links */}
            {profile?.role === ROLES.HR && (
              <NavDropdown title="HR" id="hr-dd">
                <NavDropdown.Item as={Link} to="/hr/templates">Templates</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/hr/send">Send Reviews</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/hr/compare">Compare Performance</NavDropdown.Item>
              </NavDropdown>
            )}

            {/* Manager Links */}
            {profile?.role === ROLES.MANAGER && (
              <Nav.Link as={Link} to="/manager">Manager Dashboard</Nav.Link>
            )}

            {/* Employee Links */}
            {profile?.role === ROLES.EMPLOYEE && (
              <Nav.Link as={Link} to="/employee">Employee Dashboard</Nav.Link>
            )}
          </Nav>

          <Nav>
            {profile ? (
              <NavDropdown title={profile.fullName || 'User'} id="user-dd">
                <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/change-password">Change Password</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Nav.Link as={Link} to="/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
