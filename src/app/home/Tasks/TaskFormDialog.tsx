import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import axios from "axios";
import moment from "moment";
import { Dialog } from "../../../components/Dialog";
import { TASK_PRIORITIES, TASK_STATUSES } from "../../../libs/constants";
import Spinner from "../../../components/Spinner";
import { mutate } from "swr";
import httpRequest from "../../../libs/http-request";
import { toast } from "sonner";

function TaskFormDialog({ open, onClose, task, leads }: any) {
  const editing = Boolean(task);

  const [formError, setFormError] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleCloseForm() {
    setFormError({});
    setServerError("");
    onClose();
  }

  function validateForm(formData: any) {
    const error: any = {};
    if (!formData.title?.trim()) {
      error.title = "Title is required";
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

      const payload = {
        title: (formObjectData.title as string).trim(),
        description: (formObjectData.description as string).trim(),
        dueDate: formObjectData.dueDate || null,
        status: formObjectData.status,
        priority: formObjectData.priority,
        relatedLead: formObjectData.relatedLead || null,
      };

      // API integration
      if (editing) {
        const { data } = await httpRequest.put(
          `/api/tasks/${task._id}`,
          payload,
        );
        if (data.success) {
          toast.success(data.message);
        } else {
          setServerError(data.message);
          return;
        }
      } else {
        const { data } = await httpRequest.post("/api/tasks", payload);
        if (data.success) {
          toast.success(data.message);
        } else {
          setServerError(data.message);
          return;
        }
      }

      mutate(["/api/tasks", {}]);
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
      setFormError((prev: any) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleCloseForm}
      title={editing ? "Edit task" : "New task"}
      description={
        editing
          ? "Update the details below."
          : "Fill in the details to create a task."
      }
    >
      <form
        onSubmit={handleFormSubmit}
        onChange={clearError}
        className="space-y-4"
      >
        {/* Title */}
        <div>
          <label className="nb-label">Title</label>
          <input
            name="title"
            defaultValue={task?.title || ""}
            className="nb-input"
            placeholder="e.g. Follow up with Acme Corp"
          />
          {formError.title && (
            <p className="nb-p text-rose-400">{formError.title}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="nb-label">Description</label>
          <textarea
            name="description"
            defaultValue={task?.description || ""}
            rows={3}
            className="nb-textarea"
            placeholder="Optional notes..."
          />
        </div>

        {/* Due date + Priority */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="nb-label">Due date</label>
            <input
              type="date"
              name="dueDate"
              defaultValue={
                task?.dueDate ? moment(task.dueDate).format("YYYY-MM-DD") : ""
              }
              className="nb-input"
            />
          </div>

          <div>
            <label className="nb-label">Priority</label>
            <select
              name="priority"
              defaultValue={task?.priority || "Medium"}
              className="nb-input"
            >
              {TASK_PRIORITIES.map((priority: string) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="nb-label">Status</label>
          <select
            name="status"
            defaultValue={task?.status || "Pending"}
            className="nb-input"
          >
            {TASK_STATUSES.map((status: string) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Linked lead */}
        <div>
          <label className="nb-label">Linked lead</label>
          <select
            name="relatedLead"
            defaultValue={task?.relatedLead?._id || ""}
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

        {/* Server error */}
        {serverError && <p className="nb-p text-rose-400">{serverError}</p>}

        {/* Actions */}
        <div className="space-x-4">
          <button disabled={loading} type="submit" className="nb-btn-info">
            {loading ? <Spinner /> : editing ? "Save changes" : "Create task"}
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
}

export default TaskFormDialog;
