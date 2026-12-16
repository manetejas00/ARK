import { ParkedNotice } from "@/components/ui/ParkedNotice";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { LoginView } from "@/components/account/LoginView";

export async function generateMetadata({ params }: PageProps<"/[lang]/login">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return { title: t.admin.login.title, robots: { index: false, follow: false } };
}

export default async function ParkedRoute({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ParkedNotice title="Sign in" />;
}

/* parked: sign in is off the public site
export default async function Page({ params }: PageProps<"/[lang]/login">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LoginView />;
}

*/
