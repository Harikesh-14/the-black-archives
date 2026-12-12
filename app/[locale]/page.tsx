import {
  ArrowUpRight,
  Binary,
  Fingerprint,
  Radio,
  ShieldCheck,
  Terminal,
  Wifi,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/langauge-switcher";

const collections = [
  {
    id: "01",
    key: "digitalForensics",
    code: "DFX",
    icon: Fingerprint,
    tags: ["metadata", "fileAnalysis", "recovery"],
  },
  {
    id: "02",
    key: "cryptography",
    code: "CRYPTO",
    icon: Binary,
    tags: ["ciphers", "encryption", "decryption"],
  },
  {
    id: "03",
    key: "sigint",
    code: "SIGINT",
    icon: Radio,
    tags: ["signals", "steganography", "analysis"],
  },
] as const;

const dataStream = [
  "7F 45 4C 46 00 01 02 A3",
  "FF 0A 3D 8C 72 B1 00 4E",
  "A9 2F 01 D8 5B 6C 93 10",
  "3C 7A F1 00 8E 42 B5 6D",
  "01 10 FF 3A 9D 82 4B C7",
  "D2 00 6F A1 3E 9B 72 04",
  "8C 5A 11 E7 00 2D 6B F9",
  "B4 91 03 7E C2 5D 00 A8",
];

export default function Home() {
  const t = useTranslations("HomePage");

  return (
    <main className="min-h-screen overflow-hidden bg-[#080A09] text-[#D5DED5] selection:bg-[#86B98A]/30">
      {/* NAVIGATION */}
      <nav className="relative z-30 border-b border-[#86B98A]/10 bg-[#080A09]/95">
        <div className="mx-auto flex h-18 max-w-375 items-center justify-between px-5 sm:px-8 lg:px-14">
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

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/investigations"
              className="font-mono text-[10px] tracking-widest text-[#89968A] hover:text-[#86B98A]"
            >
              {t("navigation.investigations")}
            </Link>

            <Link
              href="/dossier"
              className="font-mono text-[10px] tracking-widest text-[#89968A] hover:text-[#86B98A]"
            >
              {t("navigation.dossier")}
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <LanguageSwitcher />

            <Link
              href="#collections"
              className="flex items-center gap-2 border border-[#86B98A]/40 px-4 py-3 font-mono text-[9px] tracking-widest text-[#86B98A] transition-all hover:bg-[#86B98A] hover:text-[#080A09]"
            >
              {t("navigation.initialize")}
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative isolate border-b border-[#86B98A]/10">
        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(#86B98A 1px, transparent 1px), linear-gradient(90deg, #86B98A 1px, transparent 1px)",
            backgroundSize: "55px 55px",
            maskImage: "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />

        <div className="mx-auto max-w-375 px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
          {/* System status */}
          <div className="mb-16 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B98A]" />
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#86B98A]">
                {t("hero.networkStatus")}
              </span>
            </div>

            <span className="font-mono text-[9px] tracking-widest text-[#69766C]">
              NODE: TBA-001 / ACCESS: OPEN
            </span>
          </div>

          <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Hero typography */}
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-[#86B98A]" />
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#86B98A]">
                  {t("hero.eyebrow")}
                </span>
              </div>

              <h1 className="max-w-212.5 text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[0.91] tracking-[-0.075em] text-[#E0E9DF]">
                {t("hero.headline.line1")}
                <br />
                {t("hero.headline.line2")}
                <br />
                <span className="text-[#86B98A]">
                  {t("hero.headline.line3")}
                </span>
                <br />
                {t("hero.headline.line4")}
              </h1>

              <p className="mt-9 max-w-122.5 text-sm leading-7 text-[#89968A]">
                {t("hero.description")}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="#collections"
                  className="group flex items-center gap-4 bg-[#86B98A] px-6 py-4 font-mono text-[10px] font-bold tracking-widest text-[#080A09] transition-all hover:bg-[#A3D0A7]"
                >
                  {t("hero.explore")}
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

                <span className="font-mono text-[9px] tracking-wider text-[#69766C]">
                  {t("hero.clearance")}
                </span>
              </div>
            </div>

            {/* Signal visualization */}
            <div className="relative mx-auto w-full max-w-122.5">
              <div className="border border-[#86B98A]/20 bg-[#0C100D]/95">
                <div className="flex items-center justify-between border-b border-[#86B98A]/15 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Radio size={14} className="text-[#86B98A]" />
                    <span className="font-mono text-[9px] tracking-widest text-[#86B98A]">
                      {t("signal.title")}
                    </span>
                  </div>

                  <span className="font-mono text-[9px] text-[#69766C]">
                    RX / 001
                  </span>
                </div>

                {/* Radar */}
                <div className="relative flex h-65 items-center justify-center overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(134,185,138,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(134,185,138,.15) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />

                  <div className="relative flex h-52 w-52 items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-[#86B98A]/20" />
                    <div className="absolute inset-5 rounded-full border border-[#86B98A]/20" />
                    <div className="absolute inset-10 rounded-full border border-[#86B98A]/20" />
                    <div className="absolute inset-17 rounded-full border border-[#86B98A]/30" />

                    <div className="absolute h-px w-full bg-[#86B98A]/20" />
                    <div className="absolute h-full w-px bg-[#86B98A]/20" />

                    <div
                      className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full"
                      style={{
                        background:
                          "conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(134,185,138,.22) 360deg)",
                      }}
                    />

                    <div className="absolute left-[24%] top-[26%] h-1.5 w-1.5 rounded-full bg-[#86B98A] shadow-[0_0_12px_#86B98A]" />
                    <div className="absolute right-[20%] top-[57%] h-1 w-1 rounded-full bg-[#86B98A] shadow-[0_0_10px_#86B98A]" />

                    <div className="relative z-10 flex h-12 w-12 items-center justify-center border border-[#86B98A]/50 bg-[#86B98A]/10">
                      <Wifi size={22} className="text-[#86B98A]" />
                    </div>
                  </div>

                  <span className="absolute left-4 top-4 font-mono text-[8px] text-[#69766C]">
                    X: 084.219
                  </span>

                  <span className="absolute bottom-4 right-4 font-mono text-[8px] text-[#69766C]">
                    Y: 019.482
                  </span>
                </div>

                {/* Data output */}
                <div className="border-t border-[#86B98A]/15 p-5">
                  <div className="mb-4 flex justify-between">
                    <span className="font-mono text-[9px] tracking-widest text-[#86B98A]">
                      {t("signal.interceptedData")}
                    </span>

                    <span className="font-mono text-[8px] text-[#69766C]">
                      HEX / 16
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-4">
                    {dataStream.map((line, i) => (
                      <span
                        key={i}
                        className="font-mono text-[8px] tracking-wider text-[#718B74]"
                      >
                        {line}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#86B98A]/10 pt-4">
                    <span className="font-mono text-[8px] tracking-widest text-[#69766C]">
                      {t("signal.source")}
                    </span>

                    <span className="flex items-center gap-2 font-mono text-[8px] text-[#86B98A]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#86B98A]" />
                      {t("signal.receiving")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 -top-3 border border-[#86B98A]/30 bg-[#080A09] px-3 py-2 font-mono text-[8px] tracking-widest text-[#86B98A]">
                FIG. 001 / LIVE
              </div>
            </div>
          </div>
        </div>

        {/* Information strip */}
        <div className="border-t border-[#86B98A]/10 bg-[#0B0F0C]">
          <div className="mx-auto flex max-w-375 flex-wrap justify-between gap-5 px-5 py-5 font-mono text-[9px] tracking-widest text-[#69766C] sm:px-8 lg:px-14">
            <span>SYS://BLACK-ARCHIVES</span>
            <span>{t("infoStrip.encryption")}</span>
            <span>{t("infoStrip.records")}</span>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section
        id="collections"
        className="mx-auto max-w-375 scroll-mt-20 px-5 py-28 sm:px-8 lg:px-14"
      >
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#86B98A]" />
              <span className="font-mono text-[9px] tracking-[0.25em] text-[#86B98A]">
                {t("collections.eyebrow")}
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-tighter text-[#D5DED5] sm:text-5xl">
              {t("collections.heading")}
              <span className="text-[#86B98A]">
                {" "}{t("collections.headingAccent")}
              </span>
            </h2>
          </div>

          <p className="max-w-92.5 text-xs leading-6 text-[#89968A]">
            {t("collections.description")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {collections.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="group relative flex min-h-77.5 flex-col border border-[#86B98A]/15 bg-[#0C100D] p-7 transition-all duration-300 hover:border-[#86B98A]/50 hover:bg-[#101711] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#86B98A]">
                    {t("collections.module")} / {item.id}
                  </span>

                  <Icon
                    size={20}
                    strokeWidth={1.4}
                    className="text-[#69766C] transition-colors group-hover:text-[#86B98A]"
                  />
                </div>

                <div className="mt-12">
                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#69766C]">
                    {item.code} // {t("collections.department")}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#D5DED5]">
                    {t(`collections.${item.key}.name`)}
                  </h3>

                  <p className="mt-4 text-xs leading-6 text-[#89968A]">
                    {t(`collections.${item.key}.description`)}
                  </p>
                </div>

                <div className="mt-auto pt-8">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#86B98A]/15 px-2 py-1 font-mono text-[8px] tracking-wider text-[#718B74]"
                      >
                        {t(`collections.tags.${tag}`)}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#86B98A]/10 pt-5">
                    <span className="font-mono text-[8px] tracking-widest text-[#69766C]">
                      {t("collections.systemModule")}
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="text-[#69766C] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#86B98A]"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="about" className="border-y border-[#86B98A]/10 bg-[#0C100D]">
        <div className="mx-auto grid max-w-375 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-14">
          <div>
            <div className="flex items-center gap-3">
              <ShieldCheck size={15} className="text-[#86B98A]" />
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#86B98A]">
                {t("philosophy.eyebrow")}
              </span>
            </div>

            <div className="mt-8 space-y-4 font-mono text-[10px] text-[#69766C]">
              <p>{t("philosophy.protocols.observe")}</p>
              <p>{t("philosophy.protocols.investigate")}</p>
              <p>{t("philosophy.protocols.decode")}</p>
              <p>{t("philosophy.protocols.verify")}</p>
            </div>
          </div>

          <div>
            <h2 className="max-w-212.5 text-4xl font-bold leading-[1.15] tracking-tighter text-[#D5DED5] sm:text-6xl">
              {t("philosophy.headline.line1")}
              <br />
              {t("philosophy.headline.line2")}
              <br />
              <span className="text-[#86B98A]">
                {t("philosophy.headline.line3")}
              </span>
            </h2>

            <p className="mt-8 max-w-135 text-sm leading-7 text-[#89968A]">
              {t("philosophy.description")}
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-5 py-32 text-center sm:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(134,185,138,0.08),transparent_60%)]" />

        <div className="relative">
          <Zap size={20} className="mx-auto text-[#86B98A]" />

          <p className="mt-6 font-mono text-[9px] tracking-[0.3em] text-[#86B98A]">
            {t("cta.eyebrow")}
          </p>

          <h2 className="mt-7 text-5xl font-black tracking-[-0.07em] text-[#D5DED5] sm:text-7xl">
            {t("cta.headline")}
          </h2>

          <p className="mx-auto mt-6 max-w-100 text-xs leading-6 text-[#89968A]">
            {t("cta.description")}
          </p>

          <Link
            href="#collections"
            className="mt-10 inline-flex items-center gap-4 border border-[#86B98A]/40 px-7 py-4 font-mono text-[10px] tracking-widest text-[#86B98A] transition-all hover:bg-[#86B98A] hover:text-[#080A09]"
          >
            {t("cta.button")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#86B98A]/10 bg-[#080A09]">
        <div className="mx-auto flex max-w-375 flex-col justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center lg:px-14">
          <div className="flex items-center gap-3">
            <Terminal size={16} className="text-[#86B98A]" />
            <span className="font-mono text-[10px] font-bold tracking-widest text-[#D5DED5]">
              THE BLACK ARCHIVES
            </span>
          </div>

          <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
            {t("footer.copyright")}
          </p>

          <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
            {t("footer.status")}
          </p>
        </div>
      </footer>
    </main>
  );
}