import type { PullRequestChangeBreakdown } from "@k2code/contracts";
import { summarizeChangedFiles } from "@k2code/shared/changedFileKind";
import type { ProviderFileStats } from "@k2code/source-control-core/server/PullRequestProvider";

export function toChangeBreakdown(stats: ProviderFileStats): PullRequestChangeBreakdown {
  if (stats.truncated) return null;
  return summarizeChangedFiles(stats.files);
}
