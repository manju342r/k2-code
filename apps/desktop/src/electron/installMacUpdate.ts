// oxlint-disable effecttsgo/node-builtin-import -- Bundle replacement runs in Electron's native installer adapter.
import * as NodeChildProcess from "node:child_process";
import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeFSP from "node:fs/promises";
import * as NodePath from "node:path";
import * as NodeUtil from "node:util";

const run = NodeUtil.promisify(NodeChildProcess.execFile);

// Squirrel needs a stable signing identity. Only the ad hoc distribution uses this path.
export async function installMacUpdate(
  executable: string,
  archive: string,
  version: string,
  sha512: string,
) {
  const app = NodePath.resolve(executable, "../../..");
  if (!app.endsWith(".app") || !(await NodeFSP.lstat(app)).isDirectory())
    throw new Error("Invalid application path");
  const digest = NodeCrypto.createHash("sha512");
  for await (const chunk of NodeFS.createReadStream(archive)) digest.update(chunk);
  if (digest.digest("base64") !== sha512) throw new Error("Update checksum mismatch");

  const stage = await NodeFSP.mkdtemp(NodePath.join(NodePath.dirname(app), ".k2-update-"));
  const next = NodePath.join(stage, "K2 Code (Beta).app");
  const previous = NodePath.join(stage, "previous.app");
  let backupNeeded = false;
  try {
    await run("/usr/bin/ditto", ["-x", "-k", archive, stage]);
    if (!(await NodeFSP.lstat(next)).isDirectory()) throw new Error("Invalid application bundle");
    const plist = NodePath.join(next, "Contents/Info.plist");
    const read = async (key: string) =>
      (await run("/usr/bin/plutil", ["-extract", key, "raw", plist])).stdout.trim();
    if (
      (await read("CFBundleIdentifier")) !== "com.k2code.app" ||
      (await read("CFBundleShortVersionString")) !== version
    ) {
      throw new Error("Unexpected K2 Code update");
    }
    await run("/usr/bin/codesign", ["--verify", "--deep", next]);
    await NodeFSP.rename(app, previous);
    backupNeeded = true;
    try {
      await NodeFSP.rename(next, app);
    } catch (cause) {
      await NodeFSP.rename(previous, app);
      backupNeeded = false;
      throw cause;
    }
    backupNeeded = false;
  } finally {
    if (!backupNeeded)
      await NodeFSP.rm(stage, { recursive: true, force: true }).catch(() => undefined);
  }
}
