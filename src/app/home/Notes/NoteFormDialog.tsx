import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { Dialog } from "../../../components/Dialog";

import axios from "axios";
import Spinner from "../../../components/Spinner";
import httpRequest from "../../../libs/http-request";
import { toast } from "sonner";
import { mutate } from "swr";

const NoteFormDialog = ({ open, onClose, note, leads }: any) => {
  const editing = Boolean(note?._id);
  const [formError, setFormError] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleCloseForm() {
    setFormError({});
    setServerError("");
    onClose();
  }

  function validateForm(formData: any) {
    let error: any = {};

    if (!formData.content.trim()) {
      error.content = "Note is required";
    }

    return error;
  }

  async function handleFormSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData(e.currentTarget);
      const formObjectData: any = Object.fromEntries(formData);
      const errors = validateForm(formObjectData);

      setFormError(errors);
      if (Object.keys(errors).length > 0) {
        return;
      }
      formObjectData.pinned = formData.has("pinned");
      formObjectData.lead = formObjectData.lead || undefined;

      //   api call , finally
      if (editing) {
        const { data } = await httpRequest.put(
          `/api/notes/${note._id}`,
          formObjectData,
        );

        if (data.success) {
          toast.success(data.message);
        } else {
          setServerError(data.message);
        }
      } else {
        const { data } = await httpRequest.post("/api/notes", formObjectData);

        if (data.success) {
          toast.success(data.message);
        } else {
          setServerError(data.message);
        }
      }
      mutate(["/api/notes", {}]);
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
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="nb-label">Notes</label>
            <textarea
              name="content"
              defaultValue={note.content || ""}
              className="nb-textarea"
              placeholder="Context, next steps…"
            />
            {formError.content && (
              <p className="nb-p text-rose-400">{formError.content}</p>
            )}
          </div>
          {/* Linked lead */}
          <div className="col-span-2">
            <label className="nb-label">Linked lead</label>
            <select
              name="lead"
              defaultValue={note?.lead?._id || ""}
              className="nb-input"
            >
              <option value="">No linked lead</option>
              {leads &&
                leads.map((lead: any) => (
                  <option key={lead._id} value={lead._id}>
                    {lead.name}
                    {lead.company ? ` — ${lead.company}` : ""}
                  </option>
                ))}
            </select>
          </div>
          {/* Pinned pill toggle */}
          <div className="col-span-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-nb-line bg-nb-surface px-4 py-3 transition hover:bg-nb-surface/70">
              <div className="relative flex-shrink-0">
                <input
                  type="checkbox"
                  name="pinned"
                  defaultChecked={note?.pinned || false}
                  className="peer sr-only"
                />
                {/* Custom pill */}
                <div className="h-4 w-9  rounded-full bg-line transition peer-checked:bg-nb-accent" />
                <div className="absolute left-0 top-0 h-4 w-4 rounded-full bg-nb-surface shadow transition peer-checked:translate-x-4" />
              </div>

              <div>
                <p className="text-sm font-medium text-nb-ink">Pin this note</p>
                <p className="text-xs text-nb-ink/80">
                  Pinned notes appear at the top of the list.
                </p>
              </div>
            </label>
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

export default NoteFormDialog;
