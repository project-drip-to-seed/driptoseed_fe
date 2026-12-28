"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { useState } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const MailIcon = () => (
  <svg width="24" height="17" viewBox="0 0 24 17" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="22" height="15" rx="2" stroke="#780AC1" strokeWidth="1.4" />
    <path d="M1.5 1.8 12 9.5l10.5-7.7" stroke="#780AC1" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FormField = ({
  label,
  required,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) => (
  <label className="flex w-full flex-col gap-3 items-start">
    <span className="text-lg font-medium leading-[1.4] text-[#1F1F1F]">
      {label}
      {required && <span className="text-[#780AC1]">*</span>}
    </span>
    <input
      type={type}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border-0 border-b border-[#780AC1]/40 bg-transparent pb-2 text-[16px] text-black outline-none focus:border-[#780AC1]"
    />
  </label>
);

const GetInTouch = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({ fullName: "", email: "", phone: "", message: "" });
      setAgreed(false);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      className={`${jakarta.className} w-full bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-3.5 pb-14 sm:px-8 lg:px-10 lg:pb-20`}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-stretch justify-between gap-10 rounded-3xl border border-[#E5E5E5] bg-white p-4 sm:p-10 xl:flex-row xl:items-center">
        <div className="flex w-full flex-col items-start gap-10 xl:max-w-[440px]">
          <div className="flex flex-col items-start gap-2">
            <h2 className="text-[36px] font-bold leading-[1.25] text-[#780AC1] sm:text-[34px]">Get in touch</h2>
            <p className="text-lg leading-[1.4] text-[#686868]">
              Have a question about Drip, pricing or how it works? Send us a message and we&apos;ll get back to you within 7
              business days
            </p>
          </div>

          <div className="flex flex-col items-start gap-4">
            <p className="text-lg font-medium leading-[1.4] text-[#780AC1]">Contact us at:</p>
            <div className="flex items-center gap-3">
              <MailIcon />
              <a
                href="mailto:driptoseed@gmail.com"
                className="whitespace-nowrap text-lg leading-[1.4] text-[#780AC1] hover:underline"
              >
                driptoseed@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div
          className="w-full shrink-0 rounded-[24px] p-5 xl:min-h-[542px] xl:w-[640px] xl:max-w-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(213, 158, 251, 0.12) 11%, rgba(120, 10, 193, 0.12) 142.75%)",
          }}
        >
          {/* the desktop design has no title here; phones keep one */}
          <div className="flex flex-col gap-3 items-start sm:hidden">
            <p className="font-bold text-[24px] leading-[1.2] text-[#780AC1]">
              Get in touch
            </p>
            <p className="font-normal text-[16px] leading-[1.6] text-[#404040]">
              Let&apos;s start a conversation and explore how we can help
              your brand grow.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-8 items-start">
            <div className="flex flex-col gap-8 items-start w-full">
              <FormField
                label="Full name"
                required
                value={form.fullName}
                onChange={(v) => setForm((f) => ({ ...f, fullName: v }))}
              />
              <div className="flex flex-col items-start justify-between gap-6 w-full sm:flex-row sm:gap-10">
                <FormField
                  label="Email"
                  required
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                />
                <FormField
                  label="Phone Number"
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
                />
              </div>
              <FormField
                label="How can we help you?"
                value={form.message}
                onChange={(v) => setForm((f) => ({ ...f, message: v }))}
              />
            </div>

            <label className="flex gap-2 items-start cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 size-4 shrink-0 rounded-sm border border-[#404040] accent-[#780AC1]"
              />
              <span className="font-normal text-[12px] leading-[1.4] text-[#404040]">
                I agree to the{" "}
                <Link href="/privacy" className="text-[#780AC1] underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="text-[#780AC1] underline">
                  Terms &amp; Conditions
                </Link>
                , and to Drip contacting me about my inquiry.
              </span>
            </label>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="flex h-10 w-[180px] items-center justify-center rounded-[40px] border border-[#780AC1] font-normal text-[16px] leading-[1.2] text-[#780AC1] cursor-pointer transition duration-300 hover:-translate-y-0.5 hover:bg-[#780AC1] hover:text-white hover:shadow-[0_8px_20px_rgba(120,10,193,0.3)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-50"
            >
              {status === "submitting" ? "Submitting..." : "Submit Now"}
            </button>

            {status === "success" && (
              <p className="text-[14px] text-green-600">
                Thanks! We&apos;ll be in touch shortly.
              </p>
            )}
            {status === "error" && (
              <p className="text-[14px] text-red-600">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
