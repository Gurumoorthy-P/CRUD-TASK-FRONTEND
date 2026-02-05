import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaUsers, FaArrowRight, FaCog, FaUserPlus,  FaUserCheck } from "react-icons/fa";

type Props = {
  totalUsers?: number;
};

export default function DashboardHome({ totalUsers }: Props) {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:5000/api/users')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setCount(data.length);
        } else {
          setCount(0);
        }
      })
      .catch(err => {
        console.error(err);
        setError('Could not load users');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mt-4">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Dashboard</h1>
        <p className="text-muted">Welcome to your admin panel</p>
      </div>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4 position-relative">
              <div className="position-absolute top-0 end-0 p-3">
                <Link to="/users" className="text-primary text-decoration-none small">
                  View all users <FaArrowRight className="ms-1" size={12} />
                </Link>
              </div>
              
              <div className="d-flex align-items-center pt-4">
                <div className="bg-primary text-white rounded-circle p-3 me-3">
                  <FaUsers size={24} />
                </div>
                <div>
                  <p className="text-muted mb-1">Total Users</p>
                  <h2 className="fw-bold mb-0">
                    {loading ? 'Loading...' : (error ? '—' : (count !== null ? count : (totalUsers ?? 0)))}
                  </h2>
                  {error && <div className="text-danger small mt-1">{error}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h5 className="fw-bold mb-3">Quick Actions</h5>
              <p className="text-muted mb-4">Manage users and settings easily.</p>
              
              <div className="mt-auto">
                <Link to="/users" className="btn btn-primary">
                  Go to Users <FaArrowRight className="ms-1" size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">Recent Activities</h5>
                <Link to="/users" className="text-primary text-decoration-none small">
                  View all <FaArrowRight className="ms-1" size={12} />
                </Link>
              </div>
              
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="d-flex align-items-center p-3 border rounded">
                    <div className="bg-success text-white rounded-circle p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <FaUserPlus size={18} />
                    </div>
                    <div>
                      <p className="mb-0 fw-semibold">New Users Today</p>
                      <p className="text-muted mb-0 small">5 new registrations</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <div className="d-flex align-items-center p-3 border rounded">
                    <div className="bg-warning text-white rounded-circle p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <FaCog size={18} />
                    </div>
                    <div>
                      <p className="mb-0 fw-semibold">System Status</p>
                      <p className="text-muted mb-0 small">All systems operational</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <div className="d-flex align-items-center p-3 border rounded">
                    <div className="bg-info text-white rounded-circle p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <FaUserCheck size={18} />
                    </div>
                    <div>
                      <p className="mb-0 fw-semibold">Active Sessions</p>
                      <p className="text-muted mb-0 small">42 active users</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}