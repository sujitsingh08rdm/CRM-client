import { Link, useNavigate } from "react-router";
import AuthShell from "./AuthShell";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import axios from "axios";
import Spinner from "../../components/Spinner";
import { useAuthStore } from "../../zustand";

const Login = () => {
  const { login } = useAuthStore((state) => state);
  const navigate = useNavigate();
  const [error, setError] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginFormValidation = (data: any) => {
    const error: any = {};

    if (!data.email.trim()) {
      error.email = "Email is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      error.email = "Please enter a valid email";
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
      const loginData = Object.fromEntries(formData);
      const errors = loginFormValidation(loginData);

      setError(errors);

      if (Object.keys(errors).length > 0) {
        return;
      }

      await login(loginData);
      navigate("/");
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
        <h2 className="nb-h2">Welcome Back</h2>
        <p className="nb-p">Sign in to your TTP CRM workspace.</p>

        <form
          className="nb-card space-y-3"
          onSubmit={handleFormSubmit}
          onChange={clearError}
        >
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
              Dont Have an Account{" "}
              <Link className="nb-link" to="/register">
                Register
              </Link>
            </p>
          </div>
          <div>
            <button disabled={loading} className="nb-btn-info">
              {loading ? <Spinner /> : "Login"}
            </button>
          </div>
        </form>
      </div>
    </AuthShell>
  );
};

export default Login;
