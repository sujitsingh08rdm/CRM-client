import { useState } from "react";
import { Copy, Check, Sparkles, Wand2 } from "lucide-react";
import axios from "axios";

import { toast } from "sonner";
import httpRequest from "../libs/http-request";
import { Dialog } from "./Dialog";
import Spinner from "./Spinner";
import { cn } from "../libs/utils";

interface EmailDraft {
  subject: string;
  body: string;
}

const AiEmailDialog = ({ open, onClose, lead }: any) => {
  const [purpose, setPurpose] = useState("Follow-up");
  const [tone, setTone] = useState("Friendly & professional");
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [serverError, setServerError] = useState("");
  const [copied, setCopied] = useState(false);

  function handleCloseForm() {
    setServerError("");
    setDraft(null);
    setCopied(false);
    onClose();
  }

  async function generateEmail() {
    try {
      setLoading(true);
      setServerError("");
      setDraft(null);

      const { data } = await httpRequest.post("/api/ai/generate-email", {
        leadId: lead._id,
        purpose,
        tone,
      });

      if (data.success) {
        setDraft({
          subject: data.subject,
          body: data.body,
        });
        toast.success("Email generated successfully");
      } else {
        setServerError(data.message || "Could not generate email");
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

  async function copyEmail() {
    if (!draft) return;

    try {
      await navigator.clipboard.writeText(
        `Subject: ${draft.subject}\n\n${draft.body}`,
      );

      setCopied(true);
      toast.success("Email copied to clipboard");

      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy email");
    }
  }

  return (
    <Dialog
      open={open}
      onClose={handleCloseForm}
      title="AI Email Generator"
      description={`Generate an email for ${lead?.name || "this lead"}.`}
    >
      <div className="space-y-4">
        {/* Purpose and Tone */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="nb-label">Purpose</label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="nb-select"
              disabled={loading}
            >
              {[
                "Follow-up",
                "Sales pitch",
                "Meeting request",
                "Re-engagement",
                "Thank you",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="nb-label">Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="nb-select"
              disabled={loading}
            >
              {[
                "Friendly & professional",
                "Formal",
                "Concise & direct",
                "Warm & casual",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="button"
          onClick={generateEmail}
          disabled={loading || !lead?._id}
          className={cn(
            "nb-btn-info w-full flex items-center justify-center gap-2",
            loading && "cursor-not-allowed",
          )}
        >
          {loading ? (
            <Spinner />
          ) : (
            <>
              <Wand2 size={16} />
              {draft ? "Regenerate draft" : "Generate email"}
            </>
          )}
        </button>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-4">
            Loading... <Spinner />
          </div>
        )}

        {/* Generated Email */}
        {draft && !loading && (
          <div className="space-y-3 animate-fade-up">
            <div>
              <label className="nb-label">Subject</label>
              <input
                value={draft.subject}
                onChange={(e) =>
                  setDraft((prev) =>
                    prev ? { ...prev, subject: e.target.value } : prev,
                  )
                }
                className="nb-input"
                placeholder="Email subject"
              />
            </div>

            <div>
              <label className="nb-label">Email Body</label>
              <textarea
                rows={9}
                value={draft.body}
                onChange={(e) =>
                  setDraft((prev) =>
                    prev ? { ...prev, body: e.target.value } : prev,
                  )
                }
                className="nb-textarea"
                placeholder="Generated email content..."
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={copyEmail}
                className="nb-btn-info flex items-center gap-2"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </div>
        )}

        {/* Server Error */}
        {serverError && <p className="nb-p text-rose-400">{serverError}</p>}

        {/* Initial Message */}
        {!draft && !loading && !serverError && (
          <p className="nb-p flex items-center justify-center gap-2">
            <Sparkles size={15} />
            Generated by Google Gemini
          </p>
        )}
      </div>
    </Dialog>
  );
};

export default AiEmailDialog;
