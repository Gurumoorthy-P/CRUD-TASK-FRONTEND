import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaUserPlus, FaTrash, FaEdit, FaArrowLeft } from "react-icons/fa";

export interface User {
  _id?: string;
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
   const res = await fetch(`${import.meta.env.VITE_API_URL}/users`);
      if (!res.ok) throw new Error(`Fetch failed ${res.status}`);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Could not load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id?: string | number) => {
    if (!id) return;

    const result = await Swal.fire({
      title: 'Delete User?',
      text: 'Are you sure you want to delete this user?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    try {
     const res = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, { method: "DELETE" });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        Swal.fire('Error', body.message || 'Delete failed', 'error');
        return;
      }
      setUsers(prev => prev.filter(u => u._id !== id && u.id !== id));
      Swal.fire('Deleted!', 'User has been deleted successfully.', 'success');
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Delete failed', 'error');
    }
  };

  const totalPages = Math.ceil(users.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = users.slice(startIndex, startIndex + usersPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h1 className="fw-bold mb-2">User Management</h1>
          <p className="text-muted">Manage all registered users in the system</p>
        </div>
      
        <Link to="/add-user" className="btn btn-primary">
          <FaUserPlus className="me-2" />
          Add New User
        </Link>
      </div>

      {users.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center p-5">
            <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
              <FaUserPlus size={32} className="text-muted" />
            </div>
            <h5 className="fw-bold">No Users Found</h5>
            <p className="text-muted mb-4">Start by adding your first user</p>
          </div>
        </div>
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0 ps-4">Name</th>
                    <th className="border-0">Email</th>
                    <th className="border-0">Phone</th>
                    <th className="border-0 text-end pe-4" style={{ width: "140px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="text-center p-4">Loading users...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan={4} className="text-center p-4 text-danger">{error}</td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center p-4">No users found</td>
                    </tr>
                  ) : (
                    currentUsers.map(user => (
                      <tr key={user._id ?? user.id ?? user.email} className="align-middle">
                        <td className="ps-4 fw-semibold">
                          {user.firstName} {user.lastName}
                        </td>
                        <td>
                          <span className="text-muted">{user.email}</span>
                        </td>
                        <td>
                          <span className="text-muted">{user.phone}</span>
                        </td>
                        <td className="text-end pe-4">
                          <div className="d-flex justify-content-end gap-2">
                            <Link 
                              to={`/edit-user/${user._id ?? user.id}`} 
                              className="btn btn-sm btn-outline-primary d-flex align-items-center justify-content-center"
                              style={{ width: '36px', height: '36px' }}
                              title="Edit"
                            >
                              <FaEdit size={14} />
                            </Link>
                            <button
                              className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center"
                              style={{ width: '36px', height: '36px' }}
                              onClick={() => deleteUser(user._id ?? user.id)}
                              title="Delete"
                            >
                              <FaTrash size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          {users.length > usersPerPage && (
            <div className="card-footer border-0 bg-white d-flex justify-content-between align-items-center py-3">
              <div className="text-muted small">
                Showing {startIndex + 1} to {Math.min(startIndex + usersPerPage, users.length)} of {users.length} users
              </div>
              <div className="d-flex align-items-center gap-2">
                <button 
                  className="btn btn-sm btn-outline-secondary"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                
                <div className="d-flex gap-1">
                  {[...Array(Math.min(5, totalPages))].map((_, idx) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = idx + 1;
                    } else if (currentPage <= 3) {
                      pageNum = idx + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + idx;
                    } else {
                      pageNum = currentPage - 2 + idx;
                    }

                    return (
                      <button
                        key={pageNum}
                        className={`btn btn-sm ${currentPage === pageNum ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => handlePageClick(pageNum)}
                        style={{ minWidth: '36px' }}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button 
                  className="btn btn-sm btn-outline-secondary"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-4">
        <Link to="/" className="btn btn-outline-secondary">
          <FaArrowLeft className="me-2" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}