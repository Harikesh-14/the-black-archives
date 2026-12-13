import {
  ArrowUpRight,
  Terminal,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./langauge-switcher";

export default function Header() {
  const t = useTranslations("HomePage");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#86B98A]/10 bg-[#080A09]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-18 max-w-375 items-center justify-between px-5 sm:px-8 lg:px-14">
        {/* BRAND */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-[#86B98A]/30 bg-[#86B98A]/6">
            <Terminal size={19} className="text-[#86B98A]" />
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-[#E0E9DF]">
              THE BLACK ARCHIVES
            </p>

            <p className="mt-1 font-mono text-[8px] tracking-[0.2em] text-[#69766C]">
              {t("navigation.tagline")}
            </p>
          </div>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/investigations"
            className="font-mono text-[10px] tracking-widest text-[#89968A] transition-colors hover:text-[#86B98A]"
          >
            {t("navigation.investigations")}
          </Link>

          <Link
            href="/dossier"
            className="font-mono text-[10px] tracking-widest text-[#89968A] transition-colors hover:text-[#86B98A]"
          >
            {t("navigation.dossier")}
          </Link>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3 sm:gap-5">
          <LanguageSwitcher />

          <Link
            href="/#collections"
            className="flex items-center gap-2 border border-[#86B98A]/40 px-3 py-3 font-mono text-[9px] tracking-widest text-[#86B98A] transition-all hover:bg-[#86B98A] hover:text-[#080A09] sm:px-4"
          >
            <span className="hidden sm:inline">
              {t("navigation.initialize")}
            </span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
