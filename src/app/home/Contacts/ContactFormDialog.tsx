import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { Dialog } from "../../../components/Dialog";

import axios from "axios";
import Spinner from "../../../components/Spinner";
import httpRequest from "../../../libs/http-request";
import { toast } from "sonner";
import { mutate } from "swr";

interface LeadInterface {
  name?: string;
  email?: string;
  phone?: string;
}

const ContactFormDialog = ({ open, onClose, contact }: any) => {
  const editing = Boolean(contact?._id);
  const [formError, setFormError] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleCloseForm() {
    setFormError({});
    setServerError("");
    onClose();
  }

  function validateForm(formData: any) {
    let error: LeadInterface = {};

    if (!formData.name.trim()) {
      error.name = "Contact Name is required";
    }

    if (!formData.email.trim()) {
      error.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      error.email = "Enter valid email";
    }

    if (!formData.phone.trim()) {
      error.phone = "Phone number is required";
    } else if (!/^\+\d{1,3}-\d{10}$/.test(formData.phone)) {
      error.phone = "Enter Phone Number in valid format";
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
      const tags = formObjectData.tags;
      const formattedTags =
        typeof tags === "string"
          ? tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [];

      //   api call , finally
      if (editing) {
        const { data } = await httpRequest.put(`/api/contacts/${contact._id}`, {
          ...formObjectData,
          tags: formattedTags,
        });

        if (data.success) {
          toast.success(data.message);
        } else {
          setServerError(data.message);
        }
      } else {
        const { data } = await httpRequest.post("/api/contacts", {
          ...formObjectData,
          tags: formattedTags,
        });

        if (data.success) {
          toast.success(data.message);
        } else {
          setServerError(data.message);
        }
      }
      mutate(["/api/contacts", {}]);
      handleCloseForm();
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
    <Dialog
      open={open}
      onClose={handleCloseForm}
      title={editing ? "Edit contact" : "New contact"}
      description={
        editing
          ? "Update this contact's details."
          : "Add a contact to your pipeline."
      }
    >
      <form
        onSubmit={handleFormSubmit}
        onChange={clearError}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 gap-2">
          <div className="col-span-2">
            <label className="nb-label">Name</label>
            <input
              defaultValue={contact.name || ""}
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
              defaultValue={contact.company || ""}
              className="nb-input"
              placeholder="Company"
              name="company"
            />
          </div>
          <div className="">
            <label className="nb-label">Email</label>
            <input
              defaultValue={contact.email || ""}
              type="email"
              className="nb-input"
              placeholder="example@company.com"
              name="email"
            />
            {formError.email && (
              <p className="nb-p text-rose-400">{formError.email}</p>
            )}
          </div>
          <div className="">
            <label className="nb-label">Phone</label>
            <input
              defaultValue={contact.phone || ""}
              className="nb-input"
              placeholder="+91-9876543210"
              name="phone"
            />
            {formError.phone && (
              <p className="nb-p text-rose-400">{formError.phone}</p>
            )}
          </div>
          <div className="">
            <label className="nb-label">Tags</label>
            <input
              defaultValue={contact.tags || ""}
              type="text"
              className="nb-input"
              name="tags"
              placeholder="e.g. client, vip, partner"
            />
            <p className="text-xs text-nb-/60">
              Separate multiple tags with commas.
            </p>
            {formError.value && (
              <p className="nb-p text-rose-400">{formError.value}</p>
            )}
          </div>

          <div className="col-span-2">
            <label className="nb-label">Notes</label>
            <textarea
              name="notes"
              defaultValue={contact.notes || ""}
              className="nb-textarea"
              placeholder="Context, next steps…"
            />
          </div>
        </div>
        {serverError && <p className="nb-p text-rose-400">{serverError}</p>}
        <div className="space-x-4">
          <button disabled={loading} type="submit" className="nb-btn-info">
            {loading ? <Spinner /> : editing ? "Save changes" : "Create lead"}
          </button>
          <button
            type="button"
            onClick={handleCloseForm}
            className="nb-btn-danger"
          >
            Cancel
          </button>
        </div>
      </form>
    </Dialog>
  );
};

export default ContactFormDialog;
