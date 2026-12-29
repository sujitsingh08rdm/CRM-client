import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import Spinner from "../../../components/Spinner";
import { toast } from "sonner";
import axios from "axios";
import { Lock } from "lucide-react";
import httpRequest from "../../../libs/http-request";

const SecurityCard = () => {
  const [formError, setFormError] = useState<any>({});
  const [validationError, setValidationError] = useState("");
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function validateForm(formData: any) {
    let error: any = {};
    if (!formData.currentPassword.trim()) {
      error.currentPassword = "Current Password is required";
    } else if (formData.currentPassword.length < 8) {
      error.currentPassword = "Current Password must be at least 8 characters";
    }

    if (!formData.newPassword.trim()) {
      error.newPassword = "New Password is required";
    } else if (formData.newPassword.length < 8) {
      error.newPassword = "New Password must be at least 8 characters";
    }

    if (!formData.confirmPassword.trim()) {
      error.confirmPassword = "Confirm Password is required";
    } else if (formData.confirmPassword.length < 8) {
      error.confirmPassword = "Confirm Password must be at least 8 characters";
    }

    return error;
  }

  async function handleFormSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData(e.currentTarget);
      const formObjectData = Object.fromEntries(formData);
      const errors = validateForm(formObjectData);

      setFormError(errors);
      if (Object.keys(errors).length > 0) {
        return;
      }

      if (formObjectData.newPassword !== formObjectData.confirmPassword) {
        setValidationError("New passwords do not match");
        return;
      }

      if (formObjectData.currentPassword === formObjectData.newPassword) {
        setValidationError("New password must be different");
        return;
      }

      const { data } = await httpRequest.put(
        "/api/auth/change-password",
        formObjectData,
      );
      if (data.success) {
        toast.success("Password Updated Successfully");
      } else {
        setServerError(data.error.message);
      }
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
  }

  const clearError = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setServerError("");
    if (formError[name]) {
      setFormError((prev: any) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="nb-card-flat space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-15 h-15 bg-nb-surface shadow-lg rounded-full flex items-center justify-center">
          <Lock />
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="nb-h3">Security</h3>
          <p className="nb-p">Change your password.</p>
        </div>
      </div>
      {/* Avatar + Form */}
      <div className="space-y-4">
        {/* form */}
        <form
          onSubmit={handleFormSubmit}
          onChange={clearError}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2">
              <label className="nb-label">Current Password</label>
              <input
                className="nb-input"
                placeholder="********"
                name="currentPassword"
                type="password"
              />
              {formError.currentPassword && (
                <p className="nb-p text-rose-400">
                  {formError.currentPassword}
                </p>
              )}
            </div>
            <div className="">
              <label className="nb-label">New Password</label>
              <input
                className="nb-input"
                placeholder="********"
                name="newPassword"
                type="password"
              />
              {formError.newPassword && (
                <p className="nb-p text-rose-400">{formError.newPassword}</p>
              )}
            </div>
            <div className="">
              <label className="nb-label">Confirm New Password</label>
              <input
                className="nb-input"
                placeholder="********"
                name="confirmPassword"
                type="password"
              />
              {formError.confirmPassword && (
                <p className="nb-p text-rose-400">
                  {formError.confirmPassword}
                </p>
              )}
            </div>
          </div>
          {validationError && (
            <p className="nb-p text-rose-400">{validationError}</p>
          )}
          {serverError && <p className="nb-p text-rose-400">{serverError}</p>}
          <div className="space-x-4">
            <button disabled={loading} type="submit" className="nb-btn-info">
              {loading ? <Spinner /> : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SecurityCard;
