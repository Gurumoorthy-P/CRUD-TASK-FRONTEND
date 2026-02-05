import { useForm } from "react-hook-form";
import { useNavigate, Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaUserPlus, FaArrowLeft } from "react-icons/fa";

export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
}

export default function UserForm() {
  const { id } = useParams<{ id?: string }>();
  const [initialLoading, setInitialLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<Omit<User, "id">>({
    mode: "onChange" 
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    setInitialLoading(true);
    fetch(`${import.meta.env.VITE_API_URL}/users/${id}`)

      .then(res => {
        if (!res.ok) throw new Error(`Fetch failed ${res.status}`);
        return res.json();
      })
      .then(data => {
        const phoneNum = typeof data.phone === 'number' ? data.phone : Number(data.phone);
        reset({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: Number.isNaN(phoneNum) ? 0 : phoneNum
        });
      })
      .catch(err => {
        console.error(err);
        setError("Could not load user");
      })
      .finally(() => setInitialLoading(false));
  }, [id, reset]);

  const submitHandler = async (data: Omit<User, "id">) => {
    setLoading(true);
    try {
      if (id) {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, {

          method: 'PUT',
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          await Swal.fire('Error', body.message || 'Failed to update user', 'error');
          return;
        }
      } else {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/users`, {

          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          await Swal.fire('Error', body.message || "Failed to create user", 'error');
          return;
        }
      }

      await Swal.fire({
        icon: 'success',
        title: id ? 'User updated' : 'User saved succesfully',
        showConfirmButton: false,
        timer: 1200
      });

      reset();
      navigate("/users");
    } catch (err) {
      console.error(err);
      await Swal.fire('Error', id ? 'Failed to update user' : 'Failed to create user', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h1 className="fw-bold mb-2">{id ? 'Edit User' : 'Add New User'}</h1>
          <p className="text-muted">{id ? 'Update the user details' : 'Fill in the details below to add a new user'}</p>
        </div>
        <Link to="/users" className="btn btn-outline-secondary">
          <FaArrowLeft className="me-2" />
          Back to List
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-4 mb-3">
              <FaUserPlus size={32} className="text-primary" />
            </div>
            <h4 className="fw-bold">User Information</h4>
            <p className="text-muted">Enter the user's personal details</p>
          </div>

          {initialLoading ? (
            <div>Loading user...</div>
          ) : (
            <>
              {error && <div className="text-danger mb-3">{error}</div>}
            <form onSubmit={handleSubmit(submitHandler)}>
              <div className="row g-4">

              <div className="col-md-6">
                <label className="form-label fw-semibold">First Name *</label>
                <input
                  className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                  placeholder="Enter first name"
                  {...register("firstName", {
                    required: "First name is required",
                    minLength: {
                      value: 3,
                      message: "Minimum 3 characters required"
                    }
                  })}
                />
                {errors.firstName && (
                  <div className="invalid-feedback">{errors.firstName.message}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Last Name *</label>
                <input
                  className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                  placeholder="Enter last name"
                  {...register("lastName", {
                    required: "Last name is required",
                    minLength: {
                      value: 3,
                      message: "Minimum 3 characters required"
                    }
                  })}
                />
                {errors.lastName && (
                  <div className="invalid-feedback">{errors.lastName.message}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Email Address *</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="Enter email address"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i,
                      message: "Enter a valid email address"
                    }
                  })}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email.message}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Phone Number *</label>
                <input
                  type="tel"
                  className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                  placeholder="Enter phone number"
                  {...register("phone", {
                    valueAsNumber: true,
                    required: "Phone number is required",
                    validate: (val: number) => (Number.isInteger(val) && String(val).length === 10) || "Phone number must be 10 digits"
                  })}
                />
                {errors.phone && (
                  <div className="invalid-feedback">{errors.phone.message}</div>
                )}
              </div>

            </div>

            <div className="d-flex justify-content-end gap-3 mt-5 pt-4 border-top">
              <Link to="/users" className="btn btn-outline-secondary">
                Cancel
              </Link>
              <button type="submit" className="btn btn-primary px-5" disabled={loading || initialLoading}>
                {id ? 'Update User' : 'Save User'}
              </button>
            </div>

          </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
