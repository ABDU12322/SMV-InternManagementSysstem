import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert, Row, Col } from 'react-bootstrap';
import { internsAPI } from '../services/api';
import './Interns.css';

const Interns = () => {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [department, setDepartment] = useState('');
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    joining_date: '',
  });

  useEffect(() => {
    fetchInterns();
  }, [department, search]);

  const fetchInterns = async () => {
    try {
      setLoading(true);
      const response = await internsAPI.getAllInterns(department, search);
      setInterns(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch interns');
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (intern = null) => {
    if (intern) {
      setFormData(intern);
      setEditingId(intern.id);
    } else {
      setFormData({ name: '', email: '', department: '', joining_date: '' });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await internsAPI.updateIntern(editingId, formData);
      } else {
        await internsAPI.createIntern(formData);
      }
      setError('');
      handleCloseModal();
      fetchInterns();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this intern?')) {
      try {
        await internsAPI.deleteIntern(id);
        fetchInterns();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete intern');
      }
    }
  };

  const handleMarkAttendance = async (id) => {
    try {
      await internsAPI.markAttendance(id);
      fetchInterns();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to mark attendance');
    }
  };

  if (loading) {
    return <Container className="mt-5"><div className="text-center">Loading...</div></Container>;
  }

  return (
    <Container className="interns-container">
      <h1 className="mb-4">Interns Management</h1>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}

      <Row className="mb-4">
        <Col md={3}>
          <Form.Group>
            <Form.Label>Search by Name/Email</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group>
            <Form.Label>Filter by Department</Form.Label>
            <Form.Control
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={6} className="d-flex align-items-end">
          <Button variant="primary" onClick={() => handleShowModal()} className="w-100">
            Add New Intern
          </Button>
        </Col>
      </Row>

      <div className="table-responsive">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Joining Date</th>
              <th>Attendance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {interns.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No interns found</td>
              </tr>
            ) : (
              interns.map((intern) => (
                <tr key={intern.id}>
                  <td>{intern.id}</td>
                  <td>{intern.name}</td>
                  <td>{intern.email}</td>
                  <td>{intern.department}</td>
                  <td>{new Date(intern.joining_date).toLocaleDateString()}</td>
                  <td>{intern.attendance_count}</td>
                  <td>
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => handleMarkAttendance(intern.id)}
                      className="me-2"
                    >
                      Mark
                    </Button>
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => handleShowModal(intern)}
                      className="me-2"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(intern.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? 'Edit Intern' : 'Add New Intern'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Control
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Joining Date</Form.Label>
              <Form.Control
                type="date"
                name="joining_date"
                value={formData.joining_date}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              {editingId ? 'Update' : 'Create'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Interns;
