import { notFound } from "next/navigation";

import StageAccessGuard from "../../stage-access-guard";
import Stage01 from "./stage-01";
import Stage02 from "./stage-02";
import Stage03 from "./stage-03";
import Stage04 from "./stage-04";
import Stage05 from "./stage-05";
import Stage06 from "./stage-06";

const stageComponents: Record<number, React.ComponentType> = {
  1: Stage01,
  2: Stage02,
  3: Stage03,
  4: Stage04,
  5: Stage05,
  6: Stage06,
};

export default async function StagePage({
  params,
}: {
  params: Promise<{ stage: string }>;
}) {
  const { stage } = await params;
  const stageNumber = Number(stage);

  if (!Number.isInteger(stageNumber) || !stageComponents[stageNumber]) {
    notFound();
  }

  const Stage = stageComponents[stageNumber];

  return (
    <StageAccessGuard stage={stageNumber}>
      <Stage />
    </StageAccessGuard>
  );
}