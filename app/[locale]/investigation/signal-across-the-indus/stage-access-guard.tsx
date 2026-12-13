"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { getCompletedStages, isStageUnlocked } from "./progress";

export default function StageAccessGuard({
  stage,
  children,
}: {
  stage: number;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const completed = getCompletedStages();
    const access = isStageUnlocked(stage, completed);

    setAllowed(access);
    setChecked(true);
  }, [stage]);

  if (!checked) return null;

  if (!allowed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080A09] px-6 pt-18 text-[#D5DED5]">
        <div className="w-full max-w-md border border-[#B89559]/30 bg-[#0C100D] p-8 text-center">
          <LockKeyhole className="mx-auto mb-5 text-[#B89559]" size={30} />

          <p className="text-[10px] tracking-[0.3em] text-[#B89559]">
            SECURITY CLEARANCE / DENIED
          </p>

          <h1 className="mt-4 text-2xl">Restricted access.</h1>

          <p className="mt-4 text-sm leading-7 text-[#89968A]">
            You must complete Stage {String(stage - 1).padStart(2, "0")}
            {" "}before accessing this stage.
          </p>

          <button
            onClick={() =>
              router.replace("/investigations/signal-across-the-indus")
            }
            className="mt-7 border border-[#86B98A]/30 px-5 py-3 text-[10px] tracking-widest text-[#86B98A] hover:bg-[#86B98A]/10"
          >
            RETURN TO INVESTIGATION
          </button>
        </div>
      </main>
    );
  }

  return children;
}