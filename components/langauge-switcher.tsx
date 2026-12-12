"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useState } from "react";

type Locale = (typeof routing.locales)[number];

const languages: {
  code: Locale;
  name: string;
}[] = [
  { code: "en", name: "English" },
  { code: "tr", name: "Türkçe" },
  // Future:
  // { code: "ru", name: "Русский" },
  // { code: "de", name: "Deutsch" },
];

export default function LanguageSwitcher() {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentLanguage = languages.find(
    (language) => language.code === currentLocale
  );

  const t = useTranslations("LanguageSwitcher")

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Select language. Current language: ${currentLanguage?.name ?? currentLocale}`}
        className="flex items-center gap-2 border border-[#86B98A]/25 bg-[#101411] px-3 py-2.5 font-mono text-[10px] tracking-widest text-[#D5DED5] transition-colors hover:border-[#86B98A]/50"
      >
        <Languages size={14} className="text-[#86B98A]" />
        <span>{currentLocale.toUpperCase()}</span>
        <ChevronDown
          size={12}
          className={`text-[#69766C] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close language menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />

          <div className="absolute right-0 top-full z-50 mt-2 w-48 border border-[#86B98A]/25 bg-[#101411] p-2 shadow-xl">
            <p className="px-3 py-2 font-mono text-[8px] tracking-[0.2em] text-[#69766C]">
              {t("heading")}
            </p>

            <div className="border-t border-[#86B98A]/10 pt-2">
              {languages.map((language) => {
                const active = currentLocale === language.code;

                return (
                  <Link
                    key={language.code}
                    href={pathname}
                    locale={language.code}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between px-3 py-2.5 font-mono text-[10px] transition-colors ${
                      active
                        ? "bg-[#86B98A]/10 text-[#86B98A]"
                        : "text-[#89968A] hover:bg-[#86B98A]/5 hover:text-[#D5DED5]"
                    }`}
                  >
                    <span>{language.name}</span>
                    {active && <Check size={13} />}
                  </Link>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}