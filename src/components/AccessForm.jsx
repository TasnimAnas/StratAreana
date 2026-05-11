import { useState } from "react";

const initialState = {
  name: "",
  role: "",
  email: "",
  organization: "",
  message: "",
};

export default function AccessForm() {
  const [form, setForm] = useState(initialState);
  const [success, setSuccess] = useState("");

  const onChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setSuccess(
      `Thanks ${form.name || "there"}! Your request has been submitted.`,
    );
    setForm(initialState);
  };

  return (
    <section id="access" className="px-4 pb-20 pt-14 md:px-8">
      <div className="mx-auto w-full max-w-4xl rounded-3xl border border-white/50 bg-white/75 p-6 shadow-2xl backdrop-blur-xl md:p-8">
        <h2 className="font-display text-3xl font-bold text-slate-900">
          Request Access
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Tell us about your goals and team context.
        </p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="form-field">
            Name
            <input
              value={form.name}
              onChange={(e) => onChange("name", e.target.value)}
              required
              placeholder="Your full name"
            />
          </label>
          <label className="form-field">
            Role
            <input
              value={form.role}
              onChange={(e) => onChange("role", e.target.value)}
              required
              placeholder="MBA Candidate, Recruiter, Manager..."
            />
          </label>
          <label className="form-field">
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => onChange("email", e.target.value)}
              required
              placeholder="name@company.com"
            />
          </label>
          <label className="form-field">
            Organization
            <input
              value={form.organization}
              onChange={(e) => onChange("organization", e.target.value)}
              placeholder="School or Company"
            />
          </label>
          <label className="form-field md:col-span-2">
            Message
            <textarea
              value={form.message}
              onChange={(e) => onChange("message", e.target.value)}
              rows={4}
              placeholder="Share what capabilities you want from StratArena"
            />
          </label>
          <button
            type="submit"
            className="md:col-span-2 rounded-2xl bg-gradient-to-r from-sky-500 via-emerald-500 to-fuchsia-500 px-5 py-3 font-semibold text-white shadow-[0_16px_44px_rgba(56,189,248,0.35)] transition hover:scale-[1.01]"
          >
            Request Access
          </button>
        </form>

        {success && (
          <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            {success}
          </p>
        )}
      </div>
    </section>
  );
}
