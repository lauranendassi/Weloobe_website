"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buttonBase } from "@/components/ui/ButtonLink";
import { contactPage } from "@/data/contact";
import { mailtoLink, whatsappLink } from "@/data/site";

const { form } = contactPage;

type Errors = Partial<Record<"name" | "message", string>>;

const inputCls =
  "w-full rounded-xl border border-night/25 bg-paper px-4 py-3 text-base text-ink placeholder:text-muted transition-colors focus:border-green focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green aria-[invalid=true]:border-[#a8322c]";

export function ContactForm() {
  const [values, setValues] = useState({ name: "", company: "", subject: form.subjects[0] as string, message: "" });
  const [errors, setErrors] = useState<Errors>({});

  const update = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = form.errors.name;
    if (values.message.trim().length < 10) next.message = form.errors.message;
    setErrors(next);
    if (next.name) document.getElementById("contact-name")?.focus();
    else if (next.message) document.getElementById("contact-message")?.focus();
    return Object.keys(next).length === 0;
  };

  const buildMessage = () =>
    [
      form.whatsappIntro,
      "",
      `${form.lines.name} : ${values.name.trim()}`,
      values.company.trim() ? `${form.lines.company} : ${values.company.trim()}` : "",
      `${form.lines.subject} : ${values.subject}`,
      "",
      values.message.trim(),
    ]
      .filter((line, i, arr) => line !== "" || arr[i - 1] !== "")
      .join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  const onEmail = () => {
    if (!validate()) return;
    window.location.href = mailtoLink(`${form.emailSubject} : ${values.subject}`, buildMessage());
  };

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="form-title" className="rounded-2xl border border-line bg-cream p-6 sm:p-10">
      <h2 id="form-title" className="text-2xl font-bold text-night">
        {form.title}
      </h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="contact-name" className="font-display text-sm font-bold text-night">
            {form.fields.name.label}
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={update("name")}
            placeholder={form.fields.name.placeholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputCls}
          />
          {errors.name && (
            <p id="contact-name-error" className="text-sm text-[#a8322c]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-2">
          <label htmlFor="contact-company" className="font-display text-sm font-bold text-night">
            {form.fields.company.label} <span className="font-normal text-muted">{form.fields.company.optional}</span>
          </label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={update("company")}
            placeholder={form.fields.company.placeholder}
            className={inputCls}
          />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label htmlFor="contact-subject" className="font-display text-sm font-bold text-night">
            {form.fields.subject.label}
          </label>
          <select id="contact-subject" name="subject" value={values.subject} onChange={update("subject")} className={inputCls}>
            {form.subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label htmlFor="contact-message" className="font-display text-sm font-bold text-night">
            {form.fields.message.label}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={values.message}
            onChange={update("message")}
            placeholder={form.fields.message.placeholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={`contact-helper${errors.message ? " contact-message-error" : ""}`}
            className={`${inputCls} resize-y`}
          />
          {errors.message && (
            <p id="contact-message-error" className="text-sm text-[#a8322c]">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <p id="contact-helper" className="mt-6 text-sm text-muted">
        {form.helper}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={`${buttonBase} bg-green text-cream hover:bg-green-deep`}>
          <MessageCircle aria-hidden="true" className="size-4" strokeWidth={2} />
          {form.submit}
        </button>
        <button type="button" onClick={onEmail} className={`${buttonBase} border border-night/25 text-night hover:border-night hover:bg-night/5`}>
          {form.emailAlt}
        </button>
      </div>
    </form>
  );
}
