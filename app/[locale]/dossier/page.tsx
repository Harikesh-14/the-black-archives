import {
  ArrowUpRight,
  Archive,
  Database,
  FileText,
  Folder,
  LockKeyhole,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const directories = [
  {
    id: "RAW",
    name: "RESEARCH & ANALYSIS WING",
    description:
      "Research records, analytical reports and intelligence assessments.",
    files: "04",
    classification: "RESTRICTED",
    href: "/dossier/raw",
  },
  {
    id: "CIA",
    name: "CENTRAL INTELLIGENCE AGENCY",
    description:
      "Archived intelligence reports, field records and classified material.",
    files: "08",
    classification: "TOP SECRET",
    href: "/dossier/cia",
  },
  {
    id: "MOSSAD",
    name: "INSTITUTE FOR INTELLIGENCE",
    description:
      "Intelligence archives, historical records and classified dossiers.",
    files: "03",
    classification: "TOP SECRET",
    href: "/dossier/mossad",
  },
  {
    id: "IB",
    name: "INTELLIGENCE BUREAU",
    description:
      "Domestic intelligence records and archived investigations.",
    files: "05",
    classification: "RESTRICTED",
    href: "/dossier/ib",
  },
  {
    id: "MI6",
    name: "SECRET INTELLIGENCE SERVICE",
    description:
      "Foreign intelligence archives and historical intelligence records.",
    files: "02",
    classification: "CONFIDENTIAL",
    href: "/dossier/mi6",
  },
  {
    id: "UNASSIGNED",
    name: "UNVERIFIED RECORDS",
    description:
      "Documents awaiting verification and organizational classification.",
    files: "02",
    classification: "UNVERIFIED",
    href: "/dossier/unassigned",
  },
];

export default function DossierPage() {
  const t = useTranslations("DossierPage");

  return (
    <main className="min-h-screen overflow-hidden bg-[#080A09] pt-18 text-[#D5DED5] selection:bg-[#86B98A]/30">

      {/* HEADER / HERO */}
      <section className="relative isolate border-b border-[#86B98A]/10">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(#86B98A 1px, transparent 1px), linear-gradient(90deg, #86B98A 1px, transparent 1px)",
            backgroundSize: "55px 55px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />

        <div className="mx-auto max-w-375 px-5 py-16 sm:px-8 lg:px-14 lg:py-24">

          {/* Breadcrumb */}
          <div className="mb-16 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-[9px] tracking-widest text-[#69766C]">
              <span>SYS://BLACK-ARCHIVES</span>
              <span>/</span>
              <span className="text-[#86B98A]">
                {t("breadcrumb")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#86B98A]" />
              <span className="font-mono text-[9px] tracking-widest text-[#86B98A]">
                {t("networkStatus")}
              </span>
            </div>
          </div>

          {/* Heading */}
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#86B98A]" />
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#86B98A]">
                {t("eyebrow")}
              </span>
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.065em] text-[#E0E9DF] sm:text-7xl lg:text-8xl">
              {t("heading.line1")}
              <br />
              <span className="text-[#86B98A]">
                {t("heading.line2")}
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-sm leading-7 text-[#89968A]">
              {t("description")}
            </p>
          </div>

          {/* Statistics */}
          <div className="mt-16 grid grid-cols-2 border-y border-[#86B98A]/15 sm:grid-cols-3">

            <div className="border-r border-[#86B98A]/10 py-5 pr-4">
              <p className="font-mono text-[8px] tracking-widest text-[#69766C]">
                {t("metadata.directories")}
              </p>
              <p className="mt-2 font-mono text-xl text-[#86B98A]">
                06
              </p>
            </div>

            <div className="border-r border-[#86B98A]/10 py-5 pl-4 sm:px-6">
              <p className="font-mono text-[8px] tracking-widest text-[#69766C]">
                {t("metadata.documents")}
              </p>
              <p className="mt-2 font-mono text-xl text-[#D5DED5]">
                01
              </p>
            </div>

            <div className="col-span-2 py-5 sm:col-span-1 sm:pl-6">
              <p className="font-mono text-[8px] tracking-widest text-[#69766C]">
                {t("metadata.classification")}
              </p>
              <p className="mt-2 font-mono text-xs tracking-widest text-[#B89559]">
                TOP SECRET / RESTRICTED
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORY */}
      <section className="mx-auto max-w-375 px-5 py-20 sm:px-8 lg:px-14 lg:py-28">

        {/* Section heading */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Archive size={14} className="text-[#86B98A]" />
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#86B98A]">
                {t("directory.eyebrow")}
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#D5DED5] sm:text-4xl">
              {t("directory.heading")}
            </h2>
          </div>

          <span className="font-mono text-[9px] tracking-widest text-[#69766C]">
            {t("directory.recordCount")}
          </span>
        </div>

        {/* Folders */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {directories.map((directory, index) => (
            <Link
              key={directory.id}
              href={directory.href}
              className="group relative border border-[#86B98A]/20 bg-[#0C100D] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#86B98A]/50 hover:bg-[#101711]"
            >
              {/* Folder top */}
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center border border-[#86B98A]/20 bg-[#86B98A]/5 transition-colors group-hover:border-[#86B98A]/50 group-hover:bg-[#86B98A]/10">
                  <Folder
                    size={23}
                    strokeWidth={1.3}
                    className="text-[#86B98A] transition-transform group-hover:scale-110"
                  />
                </div>

                <span className="font-mono text-[9px] tracking-widest text-[#69766C]">
                  DIR / {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Folder information */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-2xl font-black tracking-tight text-[#E0E9DF]">
                    {directory.id}
                  </h3>

                  <span className="border border-[#B89559]/25 bg-[#B89559]/5 px-2 py-1 font-mono text-[7px] tracking-widest text-[#B89559]">
                    {directory.classification}
                  </span>
                </div>

                <p className="mt-2 font-mono text-[9px] tracking-widest text-[#86B98A]">
                  {directory.name}
                </p>

                <p className="mt-4 min-h-12 text-xs leading-6 text-[#89968A]">
                  {directory.description}
                </p>
              </div>

              {/* Folder footer */}
              <div className="mt-8 flex items-center justify-between border-t border-[#86B98A]/15 pt-5">
                <div className="flex items-center gap-2">
                  <FileText size={13} className="text-[#69766C]" />
                  <span className="font-mono text-[9px] tracking-widest text-[#89968A]">
                    {directory.files} FILES
                  </span>
                </div>

                <ArrowUpRight
                  size={16}
                  className="text-[#69766C] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#86B98A]"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Directory footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#86B98A]/10 pt-6">
          <div className="flex items-center gap-2">
            <Database size={13} className="text-[#69766C]" />
            <span className="font-mono text-[9px] tracking-widest text-[#69766C]">
              {t("directory.storage")}
            </span>
          </div>

          <span className="font-mono text-[9px] tracking-widest text-[#86B98A]">
            {t("directory.status")}
          </span>
        </div>
      </section>

      {/* ARCHIVE PROTOCOL */}
      <section className="border-y border-[#86B98A]/10 bg-[#0C100D]">
        <div className="mx-auto grid max-w-375 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-14 lg:py-20">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <ShieldCheck size={15} className="text-[#86B98A]" />
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#86B98A]">
                {t("protocol.eyebrow")}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#D5DED5] sm:text-4xl">
              {t("protocol.heading.line1")}
              <br />
              <span className="text-[#86B98A]">
                {t("protocol.heading.line2")}
              </span>
            </h2>

            <p className="mt-6 max-w-md text-xs leading-7 text-[#89968A]">
              {t("protocol.description")}
            </p>
          </div>

          <div className="grid gap-0 sm:grid-cols-2">
            {[
              {
                number: "01",
                title: t("protocol.steps.classification.title"),
                description: t("protocol.steps.classification.description"),
              },
              {
                number: "02",
                title: t("protocol.steps.storage.title"),
                description: t("protocol.steps.storage.description"),
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border-t border-[#86B98A]/15 p-6 sm:border-l sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#86B98A]">
                    {step.number} / PROTOCOL
                  </span>
                  <LockKeyhole size={16} className="text-[#69766C]" />
                </div>

                <h3 className="mt-8 text-base font-semibold text-[#D5DED5]">
                  {step.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#89968A]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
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
            <span className="text-[#86B98A]">SYS.OPTIMAL</span>
            {" / "}
            {t("footer.status")}
          </p>
        </div>
      </footer>
    </main>
  );
}
