import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { internsAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalInterns: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const response = await internsAPI.getStatistics();
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="mt-5">
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  return (
    <Container className="dashboard-container">
      <h1 className="mb-4">Dashboard</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <h5 className="stat-title">Total Interns</h5>
              <h2 className="stat-value">{stats.totalInterns}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <h5 className="stat-title">Total Tasks</h5>
              <h2 className="stat-value">{stats.totalTasks}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <h5 className="stat-title">Completed Tasks</h5>
              <h2 className="stat-value text-success">{stats.completedTasks}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <h5 className="stat-title">Pending Tasks</h5>
              <h2 className="stat-value text-warning">{stats.pendingTasks}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={12}>
          <Card>
            <Card.Body>
              <h5>Quick Overview</h5>
              <p>Welcome to the Intern Management Portal. Use the navigation menu to manage interns and their tasks.</p>
              <ul>
                <li>View and manage all interns</li>
                <li>Create and assign tasks</li>
                <li>Track task progress</li>
                <li>Mark attendance</li>
                <li>Filter by department</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
