"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiError } from "@/lib/portal/client";
import { Field, FormAlert, PasswordInput, SubmitButton, TextInput } from "./form";
import { Card } from "./ui";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setLoading(true);
    try {
      await api("/auth/login", { method: "POST", body: { email, password } });
      router.push("/dashboard");
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Card className="flex flex-col gap-6 !border-[#EEE] !p-5 sm:!p-10 [&_input]:border-[#E7CCFD] [&_input]:transition [&_input:hover]:border-[#780AC1]/60 [&_label]:text-base [&_label]:text-[#780AC1]">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-busy={loading}>
        {error && <FormAlert>{error}</FormAlert>}
        <Field label="Email" required htmlFor="email">
          <TextInput id="email" type="email" autoComplete="username" value={email} onChange={setEmail} autoFocus />
        </Field>
        <Field label="Password" required htmlFor="password">
          <PasswordInput id="password" autoComplete="current-password" value={password} onChange={setPassword} maxLength={128} />
        </Field>
        <SubmitButton loading={loading} loadingText="Logging in…" className="w-full !rounded-xl !py-4 !text-lg !font-bold cursor-pointer transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(120,10,193,0.3)]">
          Login
        </SubmitButton>
      </form>
      <div className="text-center text-[12px] sm:text-[14px] leading-[1.6] text-[#686868]">
        New to Drip?{" "}
        <Link href="/apply/creator" className="text-[#780AC1] underline">
          Apply as a creator
        </Link>{" "}
        or{" "}
        <Link href="/apply/editor" className="text-[#780AC1] underline">
          as an editor
        </Link>
      </div>
    </Card>
  );
}
