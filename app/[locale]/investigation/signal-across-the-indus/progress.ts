export const PROGRESS_KEY = "black-archives:indus-progress";

export function getCompletedStages(): number[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(PROGRESS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function isStageUnlocked(
  stage: number,
  completed: number[]
): boolean {
  if (stage === 1) return true;
  return completed.includes(stage - 1);
}

export function completeStage(stage: number): number[] {
  const completed = getCompletedStages();

  if (!completed.includes(stage)) {
    completed.push(stage);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(completed));
  }

  return completed;
}