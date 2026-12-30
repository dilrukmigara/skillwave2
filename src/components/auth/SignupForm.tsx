"use client";
import { programmes, programmeId } from "@/lib/programmes";
import { useActionState, useState } from "react";
import { signUp } from "@/app/auth/actions";

const input = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";
export function SignupForm({ enabled, course }: { enabled: boolean; course?: string }) {
  const [state, action, pending] = useActionState(signUp, {});
  const [show, reveal] = useState(false);
  const [selection, choose] = useState(programmeId(course) ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return <form action={action} className="space-y-5">
    <label className="block text-sm font-medium">Course of interest
      <select name="course" className={input} value={selection} onChange={e => choose(e.target.value)}>
        <option value="">Choose later / Other course</option>
        {Object.entries(programmes).map(([id, item]) => <option key={id} value={id}>{item.title}</option>)}
      </select>
    </label>
    <p lang="si" className="rounded-xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-950">ගිණුම හදාගෙන පිවිසුණු පසු ඔබට ගැළපෙන පන්තිය තෝරා Request enrollment ඔබන්න.</p>
    <label className="block text-sm font-medium">Full name<input required name="full_name" value={name} onChange={e => setName(e.target.value)} autoComplete="name" minLength={2} maxLength={100} className={input} /></label>
    <label className="block text-sm font-medium">Email address<input required name="email" value={email} onChange={e => setEmail(e.target.value)} type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" className={input} /></label>
    <label className="block text-sm font-medium">Password<input required name="password" type={show ? "text" : "password"} autoComplete="new-password" minLength={12} maxLength={128} className={input} /><span className="mt-2 block text-xs text-slate-500">At least 12 characters.</span></label>
    <label className="block text-sm font-medium">Confirm password<input required name="confirm_password" type={show ? "text" : "password"} autoComplete="new-password" minLength={12} maxLength={128} className={input} /></label>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={show} onChange={e => reveal(e.target.checked)} /> Show passwords</label>
    {!enabled && <p role="status" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Registration is temporarily unavailable. <a href="/#contact" className="underline">Contact the academy</a>.</p>}
    {state.error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{state.error}</p>}
    {state.success && <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">{state.success}</p>}
    <button disabled={pending || !enabled} className="w-full rounded-xl bg-gradient-to-r from-[#305a49] to-[#183d64] px-5 py-3 font-semibold text-white disabled:opacity-50">{pending ? "Creating account…" : "Create student account"}</button>
    <p className="text-xs text-slate-500">Your selection is saved with your account. Batch availability is shown after sign-in.</p>
  </form>;
}
