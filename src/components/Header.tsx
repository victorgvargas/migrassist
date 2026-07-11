import Link from "next/link";
import { getSession } from "@/lib/session";
import { getLocale, getDictionary } from "@/lib/i18n";
import { signOut } from "@/lib/actions/auth";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default async function Header() {
  const [session, locale] = await Promise.all([getSession(), getLocale()]);
  const dict = getDictionary(locale);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href={session ? "/dashboard" : "/"} className="font-bold text-blue-700 text-lg">
          {dict.common.appName}
        </Link>

        {session && (
          <nav className="flex items-center gap-4 text-sm text-gray-700">
            <Link href="/dashboard" className="hover:text-blue-700">
              {dict.nav.dashboard}
            </Link>
            <Link href="/documents" className="hover:text-blue-700">
              {dict.nav.documents}
            </Link>
            <Link href="/resources" className="hover:text-blue-700">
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
                className="text-sm text-gray-500 hover:text-gray-800"
              >
                {dict.common.signOut}
              </button>
            </form>
          ) : (
            <Link
              href="/auth/signin"
              className="text-sm text-blue-700 hover:underline"
            >
              {dict.auth.signIn}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
