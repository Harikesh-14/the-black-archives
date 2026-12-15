"use client";

import {
  ArrowUpRight,
  Archive,
  FileSearch,
  Fingerprint,
  LockKeyhole,
  Radio,
  ShieldCheck,
  Terminal,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useState } from "react";

const ITEMS_PER_PAGE = 5;

const investigations = [
  {
    id: "RAW-001",
    title: "SIGNAL ACROSS",
    subtitle: "THE INDUS.",
    reference: "RAW-001-SATI",
    // classification: "RESTRICTED",
    descriptionKey: "case.description",
    difficulty: "ADVANCED",
    type: "MIXED",
    categories: [
      "DIGITAL FORENSICS",
      "SIGNAL INTELLIGENCE",
      "CRYPTOGRAPHY",
    ],
    href: "/investigation/signal-across-the-indus",
  },
];

export default function InvestigationsPage() {
  const t = useTranslations("InvestigationsPage");

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    investigations.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentInvestigations = investigations.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const startRecord = startIndex + 1;

  const endRecord = Math.min(
    startIndex + ITEMS_PER_PAGE,
    investigations.length
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#080A09] text-[#D5DED5] selection:bg-[#86B98A]/30">
      <section className="relative isolate border-b border-[#86B98A]/10">
        {/* Background grid */}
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
          {/* Breadcrumb / Status */}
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

          {/* Index metadata */}
          <div className="mt-16 grid grid-cols-2 border-y border-[#86B98A]/15 sm:grid-cols-3">
            <div className="border-r border-[#86B98A]/10 py-5 pr-4">
              <p className="font-mono text-[8px] tracking-widest text-[#69766C]">
                {t("metadata.directory")}
              </p>
              <p className="mt-2 font-mono text-xs text-[#D5DED5]">
                {t("metadata.investigationIndex")}
              </p>
            </div>

            <div className="border-r border-[#86B98A]/10 py-5 pl-4 sm:px-6">
              <p className="font-mono text-[8px] tracking-widest text-[#69766C]">
                {t("metadata.classification")}
              </p>
              <p className="mt-2 font-mono text-xs text-[#B89559]">
                {t("metadata.restricted")}
              </p>
            </div>

            <div className="col-span-2 py-5 sm:col-span-1 sm:pl-6">
              <p className="font-mono text-[8px] tracking-widest text-[#69766C]">
                {t("metadata.archive")}
              </p>
              <p className="mt-2 font-mono text-xs text-[#86B98A]">
                {t("metadata.archiveValue")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INVESTIGATION DIRECTORY */}
      <section className="mx-auto max-w-375 px-5 sm:px-8 lg:px-14">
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

        {/* Investigation cards */}
        <div className="space-y-6">
          {currentInvestigations.map((investigation) => (
            <article
              key={investigation.id}
              className="group relative border border-[#86B98A]/20 bg-[#0C100D] transition-colors duration-300 hover:border-[#86B98A]/45"
            >
              {/* Card top bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#86B98A]/15 px-5 py-4 sm:px-8">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 bg-[#B89559]" />

                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#B89559]">
                    {t("case01.classifiedCase01")}
                  </span>
                </div>

                <span className="border border-[#B89559]/30 bg-[#B89559]/5 px-3 py-1.5 font-mono text-[8px] tracking-widest text-[#B89559]">
                {t("case01.restricted")}
                </span>
              </div>

              <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
                {/* Main case information */}
                <div className="p-6 sm:p-10 lg:p-12">
                  <div className="mb-8 flex items-center gap-3">
                    <Radio size={15} className="text-[#86B98A]" />

                    <span className="font-mono text-[9px] tracking-[0.2em] text-[#69766C]">
                      {t("case01.case01Reference")}
                    </span>
                  </div>

                  <h3 className="max-w-2xl text-4xl font-black leading-[0.95] tracking-[-0.06em] text-[#E0E9DF] sm:text-6xl">
                    {t("case01.title01")}
                    <br />
                    <span className="text-[#86B98A]">
                      {t("case01.title02")}
                    </span>
                  </h3>

                  <p className="mt-8 max-w-xl text-sm leading-7 text-[#89968A]">
                    {t(investigation.descriptionKey)}
                  </p>

                  {/* Case attributes */}
                  <div className="mt-10 flex flex-wrap gap-2">
                    {t.raw("case01.tags").map((category: string) => (
                      <span
                        key={category}
                        className="border border-[#86B98A]/20 px-3 py-2 font-mono text-[8px] tracking-widest text-[#89968A]"
                      >
                        {category}
                      </span>
                    ))}
                  </div>

                  {/* Action */}
                  <div className="mt-12">
                    <Link
                      href={investigation.href}
                      className="group/button inline-flex items-center gap-4 bg-[#86B98A] px-6 py-4 font-mono text-[10px] font-bold tracking-widest text-[#080A09] transition-colors hover:bg-[#A3D0A7]"
                    >
                      {t("case.open")}

                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover/button:-translate-y-1 group-hover/button:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                {/* Case metadata panel */}
                <div className="flex flex-col border-t border-[#86B98A]/15 bg-[#101411]/60 lg:border-l lg:border-t-0">
                  <div className="relative flex min-h-64 flex-1 items-center justify-center overflow-hidden border-b border-[#86B98A]/15">
                    <div
                      className="absolute inset-0 opacity-[0.12]"
                      style={{
                        backgroundImage:
                          "linear-gradient(#86B98A 1px, transparent 1px), linear-gradient(90deg, #86B98A 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />

                    <div className="relative flex h-44 w-44 items-center justify-center">
                      <div className="absolute inset-0 rounded-full border border-[#86B98A]/20" />
                      <div className="absolute inset-5 rounded-full border border-[#86B98A]/20" />
                      <div className="absolute inset-10 rounded-full border border-[#86B98A]/20" />

                      <div className="absolute h-px w-full bg-[#86B98A]/20" />
                      <div className="absolute h-full w-px bg-[#86B98A]/20" />

                      <div className="absolute h-28 w-28 animate-[spin_12s_linear_infinite] rounded-full border border-transparent border-t-[#86B98A]/50" />

                      <div className="relative flex h-14 w-14 items-center justify-center border border-[#86B98A]/40 bg-[#86B98A]/10">
                        <Fingerprint
                          size={27}
                          strokeWidth={1}
                          className="text-[#86B98A]"
                        />
                      </div>

                      <span className="absolute left-0 top-0 font-mono text-[8px] text-[#69766C]">
                        SIG / {investigation.id}
                      </span>

                      <span className="absolute bottom-0 right-0 font-mono text-[8px] text-[#69766C]">
                        RX / LOST
                      </span>
                    </div>

                    <span className="absolute bottom-4 left-5 font-mono text-[8px] tracking-widest text-[#69766C]">
                      {t("case.visualLabel")}
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="p-6 sm:p-8">
                    <p className="mb-5 font-mono text-[9px] tracking-[0.2em] text-[#69766C]">
                      {t("case.recordDetails")}
                    </p>

                    <div className="space-y-5">
                      <div className="flex items-center justify-between border-b border-[#86B98A]/10 pb-3">
                        <span className="font-mono text-[9px] text-[#69766C]">
                          {t("case.difficulty")}
                        </span>

                        <span className="font-mono text-[9px] tracking-widest text-[#B89559]">
                          {t('case01.advanced')}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-[#86B98A]/10 pb-3">
                        <span className="font-mono text-[9px] text-[#69766C]">
                          {t("case.type")}
                        </span>

                        <span className="font-mono text-[9px] tracking-widest text-[#D5DED5]">
                          {t('case01.mixed')}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-[#86B98A]/10 pb-3">
                        <span className="font-mono text-[9px] text-[#69766C]">
                          {t("case.reference")}
                        </span>

                        <span className="font-mono text-[9px] tracking-widest text-[#D5DED5]">
                          {investigation.id}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-[#69766C]">
                          {t("case.access")}
                        </span>

                        <span className="flex items-center gap-2 font-mono text-[9px] tracking-widest text-[#86B98A]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#86B98A]" />
                          {t("case.accessValue")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 border-t border-[#86B98A]/15 pt-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

              {/* Record information */}
              <div>
                <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                  {t("pagination.displayingRecords")}
                </p>

                <p className="mt-2 font-mono text-xs tracking-widest text-[#D5DED5]">
                  <span className="text-[#86B98A]">
                    {String(startRecord).padStart(2, "0")}
                    {" — "}
                    {String(endRecord).padStart(2, "0")}
                  </span>

                  <span className="mx-2 text-[#69766C]">/</span>

                  {String(investigations.length).padStart(2, "0")}
                  <span className="ml-2 text-[#69766C]">
                    {t("pagination.totalRecords")}
                  </span>
                </p>
              </div>

              {/* Navigation */}
              <div className="flex flex-wrap items-center gap-2">

                {/* Previous */}
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="flex h-10 items-center gap-2 border border-[#86B98A]/20 px-4 font-mono text-[9px] tracking-widest text-[#89968A] transition-colors hover:border-[#86B98A]/50 hover:text-[#86B98A] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={14} />
                  {t("pagination.prev")}
                </button>

                {/* Page numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      aria-current={currentPage === page ? "page" : undefined}
                      className={`flex h-10 min-w-10 items-center justify-center border px-3 font-mono text-[10px] transition-colors ${currentPage === page
                        ? "border-[#86B98A] bg-[#86B98A] font-bold text-[#080A09]"
                        : "border-[#86B98A]/20 text-[#89968A] hover:border-[#86B98A]/50 hover:text-[#86B98A]"
                        }`}
                    >
                      {String(page).padStart(2, "0")}
                    </button>
                  )
                )}

                {/* Next */}
                <button
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, totalPages)
                    )
                  }
                  disabled={currentPage === totalPages}
                  className="flex h-10 items-center gap-2 border border-[#86B98A]/20 px-4 font-mono text-[9px] tracking-widest text-[#89968A] transition-colors hover:border-[#86B98A]/50 hover:text-[#86B98A] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {t("pagination.next")}
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Page indicator */}
            <div className="mt-6 h-px w-full bg-[#86B98A]/10">
              <div
                className="h-px bg-[#86B98A] transition-all duration-500"
                style={{
                  width: `${(currentPage / totalPages) * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </section>

      {/* INVESTIGATION PROTOCOL */}
      <section className="border-y border-[#86B98A]/10 bg-[#0C100D]">
        <div className="mx-auto grid max-w-375 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-14 lg:py-24">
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
                icon: FileSearch,
                title: t("protocol.steps.evidence.title"),
                description: t("protocol.steps.evidence.description"),
              },
              {
                number: "02",
                icon: Fingerprint,
                title: t("protocol.steps.analysis.title"),
                description: t("protocol.steps.analysis.description"),
              },
              {
                number: "03",
                icon: LockKeyhole,
                title: t("protocol.steps.decoding.title"),
                description: t("protocol.steps.decoding.description"),
              },
              {
                number: "04",
                icon: ShieldCheck,
                title: t("protocol.steps.verification.title"),
                description: t("protocol.steps.verification.description"),
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="border-t border-[#86B98A]/15 p-6 sm:border-l sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-[#86B98A]">
                      {step.number} / {t("protocol.protocol")}
                    </span>
                    <Icon size={16} className="text-[#69766C]" />
                  </div>

                  <h3 className="mt-8 text-base font-semibold text-[#D5DED5]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#89968A]">
                    {step.description}
                  </p>
                </div>
              );
            })}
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