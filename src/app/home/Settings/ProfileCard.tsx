import axios from "axios";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import Spinner from "../../../components/Spinner";
import { User } from "lucide-react";
import { Avatar } from "../../../components/Avatar";
import { toast } from "sonner";

const ProfileCard = ({ user, updateUser }: any) => {
  const [formError, setFormError] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function validateForm(formData: any) {
    let error: any = {};
    if (!formData.name.trim()) {
      error.name = "Contact Name is required";
    }
    if (!formData.company.trim()) {
      error.company = "Company name is required";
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
      await updateUser(formObjectData);
      toast.success("Profile Information Updated");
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
          <User />
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="nb-h3">Profile</h3>
          <p className="nb-p">Update your personal information.</p>
        </div>
      </div>
      {/* Avatar + Form */}
      <div className="space-y-4">
        {/* avatar */}
        <div className="flex items-center gap-4 rounded-2xl bg-nb-select px-4 py-3">
          <Avatar name={user?.name} size="lg" className="bg-indigo-300" />
          <div>
            <p className="text-sm font-semibold text-nb-line capitalize">
              {user?.name}
            </p>
            <p className="text-xs text-nb-ink">{user?.email}</p>
          </div>
        </div>
        {/* form */}
        <form
          onSubmit={handleFormSubmit}
          onChange={clearError}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2">
              <label className="nb-label">Full Name</label>
              <input
                defaultValue={user.name || ""}
                className="nb-input"
                placeholder="Contact name"
                name="name"
              />
              {formError.name && (
                <p className="nb-p text-rose-400">{formError.name}</p>
              )}
            </div>
            <div className="">
              <label className="nb-label">Company</label>
              <input
                defaultValue={user.company || ""}
                className="nb-input"
                placeholder="Company"
                name="company"
              />
              {formError.company && (
                <p className="nb-p text-rose-400">{formError.company}</p>
              )}
            </div>
            <div className="">
              <label className="nb-label">Email</label>
              <input
                defaultValue={user.email || ""}
                disabled={true}
                type="email"
                className="nb-input opacity-60 cursor-not-allowed border-dotted"
                placeholder="example@company.com"
                name="email"
              />
              <p className="nb-p text-nb-accent">
                {"Email Can't Be Changed, Please contact Support"}
              </p>
            </div>
          </div>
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

export default ProfileCard;
