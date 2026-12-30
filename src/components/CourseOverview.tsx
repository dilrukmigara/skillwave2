import Link from "next/link";
import { type Programme, programmes } from "@/lib/programmes";

export function CourseOverview({ id }: { id: Programme }) {
  const course = programmes[id];
  const register = "/register?course=" + id;
  return <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-8">
    <Link className="font-medium underline underline-offset-4" href="/#levels">← All courses</Link>
    <header className="mt-6 rounded-3xl bg-gradient-to-br from-[#183d64] to-[#175443] p-7 text-white md:p-12">
      <p className="text-sm font-semibold tracking-wide text-emerald-100">ONLINE · WEEKENDS · 3 HOURS PER CLASS</p>
      <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{course.title}</h1>
      <p className="mt-5 text-lg font-bold text-emerald-100">{course.meta}</p>
      <p className="mt-5 max-w-2xl leading-7">{course.intro}</p>
      <p lang="si" className="mt-3 max-w-2xl leading-8">{course.si}</p>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <Link className="rounded-xl bg-white px-5 py-3 font-bold text-emerald-900" href={register}>Register as a student →</Link>
        <Link className="underline underline-offset-4" href="/lms">Existing student? Find a batch</Link>
      </div>
    </header>
    <h2 className="mb-5 mt-10 text-3xl font-bold">What you’ll build</h2>
    <div className="grid gap-5 md:grid-cols-2">{course.units.map(([period, title, topics, project]) =>
      <article key={period} className="rounded-2xl border border-slate-200 p-6 dark:border-white/20">
        <p className="font-semibold text-emerald-800 dark:text-emerald-300">{period}</p>
        <h3 className="my-3 text-xl font-bold">{title}</h3><p className="leading-7">{topics}</p>
        <p className="mt-4 rounded-xl bg-emerald-50 p-4 leading-7 text-emerald-950"><strong>Project · </strong>{project}</p>
      </article>)}</div>
    <h2 className="mb-3 mt-9 text-2xl font-bold">Before you join</h2>
    <p className="leading-7">{course.kit}</p><p className="mt-3 leading-7">{course.assessment}</p>
    <p className="my-5">Create your account, sign in and request an open batch. Your place is confirmed after academy approval.</p>
    <Link className="inline-block rounded-xl bg-emerald-800 px-6 py-3 font-semibold text-white" href={register}>Start registration →</Link>
  </div>;
}
