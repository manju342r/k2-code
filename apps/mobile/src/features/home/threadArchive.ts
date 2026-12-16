import {
  threadRuntimeCanArchive,
  type ThreadRuntimeSummary,
} from "@k2code/client-runtime/state/models";

export function threadCanArchive(runtime: ThreadRuntimeSummary | null | undefined): boolean {
  return threadRuntimeCanArchive(runtime);
}
