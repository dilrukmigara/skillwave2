import { AuthPage } from "@/components/auth/AuthPage";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; course?: string }>;
}) {
  const { notice, course } = await searchParams;
  return <AuthPage role="student" mode="register" course={course} notice={notice} />;
}
