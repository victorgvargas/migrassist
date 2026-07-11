import Link from "next/link";
import { getSession } from "@/lib/session";
import { getLocale, getDictionary } from "@/lib/i18n";
import { signOut } from "@/lib/actions/auth";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default async function Header() {
  const [session, locale] = await Promise.all([getSession(), getLocale()]);
  const dict = getDictionary(locale);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link
          href={session ? "/dashboard" : "/"}
          className="flex items-center gap-2 font-bold text-lg tracking-tight text-slate-900"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm">
            M
          </span>
          {dict.common.appName}
        </Link>

        {session && (
          <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
            <Link href="/dashboard" className="hover:text-indigo-600 transition-colors">
              {dict.nav.dashboard}
            </Link>
            <Link href="/documents" className="hover:text-indigo-600 transition-colors">
              {dict.nav.documents}
            </Link>
            <Link href="/resources" className="hover:text-indigo-600 transition-colors">
              {dict.nav.resources}
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          {session ? (
            <form action={signOut}>
              <button
                type="submit"
                className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
              >
                {dict.common.signOut}
              </button>
            </form>
          ) : (
            <Link
              href="/auth/signin"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              {dict.auth.signIn}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
