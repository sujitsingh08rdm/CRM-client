import { Link, useNavigate } from "react-router";
import AuthShell from "./AuthShell";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import httpRequest from "../../libs/http-request";
import axios from "axios";
import Spinner from "../../components/Spinner";

const Register = () => {
  const [error, setError] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const registerFormValidation = (data: any) => {
    const error: any = {};

    if (!data.name.trim()) {
      error.name = "Name is Required";
    }

    if (!data.email.trim()) {
      error.email = "Email is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      error.email = "Please enter a valid email";
    }

    if (!data.company.trim()) {
      error.company = "Company is Required";
    }

    if (!data.password.trim()) {
      error.password = "Password is Required";
    } else if (data.password.length < 8) {
      error.password = "Password must be at least 8 characters";
    }

    return error;
  };

  const handleFormSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    try {
      event.preventDefault();
      setLoading(true);
      setServerError("");
      const formData = new FormData(event.currentTarget);
      const registerData = Object.fromEntries(formData);
      const errors = registerFormValidation(registerData);
      setError(errors);

      if (Object.keys(errors).length > 0) {
        return;
      }

      const { data } = await httpRequest.post(
        "/api/auth/register",
        registerData,
      );
      console.log(data);
      navigate("/login");
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      setServerError(message);
    } finally {
      setLoading(false);
    }
  };

  const clearError = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setServerError("");
    if (error[name]) {
      setError((prev: any) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <AuthShell>
      <div className="nb-card-flat space-y-1">
        <h2 className="nb-h2">Create your account</h2>
        <p className="nb-p">Start managing your pipeline in minutes.</p>

        <form
          className="nb-card space-y-3"
          onSubmit={handleFormSubmit}
          onChange={clearError}
        >
          <div>
            <label className="nb-label">Name</label>
            <input
              name="name"
              type="text"
              className="nb-input"
              placeholder="John Doe"
            />
            {error.name && <p className="nb-p text-rose-400">{error.name}</p>}
          </div>
          <div>
            <label className="nb-label">Email</label>
            <input
              name="email"
              type="email"
              className="nb-input"
              placeholder="placeholder@test.com"
            />
            {error.email && <p className="nb-p text-rose-400">{error.email}</p>}
          </div>
          <div>
            <label className="nb-label">Company</label>
            <input
              name="company"
              type="text"
              className="nb-input"
              placeholder="XYZ Infotech"
            />
            {error.company && (
              <p className="nb-p text-rose-400">{error.company}</p>
            )}
          </div>
          <div>
            <label className="nb-label">Password</label>
            <input
              name="password"
              type="password"
              className="nb-input"
              placeholder="*******"
            />
            {error.password && (
              <p className="nb-p text-rose-400">{error.password}</p>
            )}
          </div>
          {serverError && <p className="nb-p text-rose-400">{serverError}</p>}
          <div>
            <p className="nb-p">
              Already have an Account{" "}
              <Link className="nb-link" to="/login">
                Login
              </Link>
            </p>
          </div>
          <div>
            <button disabled={loading} className="nb-btn-info">
              {loading ? <Spinner /> : "Register"}
            </button>
          </div>
        </form>
      </div>
    </AuthShell>
  );
};

export default Register;
