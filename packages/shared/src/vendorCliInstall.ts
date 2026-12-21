/**
 * The vendors' own install scripts for the CLIs K2 Code can set up on first run. The server runs
 * these and the clients show them, so both read this one table. None needs Node or sudo.
 */
const VENDOR_CLI_INSTALL_SPECS = {
  claudeAgent: {
    binary: "claude",
    posix: "curl -fsSL https://claude.ai/install.sh | bash",
    windowsUrl: "https://claude.ai/install.ps1",
    env: {} as Readonly<Record<string, string>>,
  },
  codex: {
    binary: "codex",
    posix: "curl -fsSL https://chatgpt.com/codex/install.sh | sh",
    windowsUrl: "https://chatgpt.com/codex/install.ps1",
    // Skips the script's "Start Codex now?" prompt when K2 Code runs it unattended.
    env: { CODEX_NON_INTERACTIVE: "1" } as Readonly<Record<string, string>>,
  },
  antigravity: {
    binary: "agy",
    posix: "curl -fsSL https://antigravity.google/cli/install.sh | bash",
    windowsUrl: "https://antigravity.google/cli/install.ps1",
    env: {} as Readonly<Record<string, string>>,
  },
} as const;

export type VendorCliInstallDriver = keyof typeof VENDOR_CLI_INSTALL_SPECS;

function isVendorCliInstallDriver(driver: string): driver is VendorCliInstallDriver {
  return Object.hasOwn(VENDOR_CLI_INSTALL_SPECS, driver);
}

export function vendorCliInstallCommand(
  driver: VendorCliInstallDriver,
  platform: "darwin" | "linux" | "windows" | "unknown",
): string {
  const spec = VENDOR_CLI_INSTALL_SPECS[driver];
  return platform === "windows" ? `irm ${spec.windowsUrl} | iex` : spec.posix;
}

export function vendorCliWindowsInstallUrl(driver: VendorCliInstallDriver): string {
  return VENDOR_CLI_INSTALL_SPECS[driver].windowsUrl;
}

export function vendorCliInstallEnv(
  driver: VendorCliInstallDriver,
): Readonly<Record<string, string>> {
  return VENDOR_CLI_INSTALL_SPECS[driver].env;
}

export function vendorCliBinary(driver: VendorCliInstallDriver): string {
  return VENDOR_CLI_INSTALL_SPECS[driver].binary;
}

/**
 * Where each script puts its CLI, given the env the script runs with. None of them changes the
 * PATH of a process that is already running, so the server appends these to the PATH it gives
 * providers.
 */
function vendorCliInstallDirectory(
  driver: VendorCliInstallDriver,
  input: {
    readonly platform: NodeJS.Platform;
    readonly home: string;
    readonly env: NodeJS.ProcessEnv;
  },
): string {
  const windows = input.platform === "win32";
  const read = (name: string) =>
    (windows
      ? Object.entries(input.env).findLast(([key]) => key.toUpperCase() === name)?.[1]
      : input.env[name]
    )?.trim() || undefined;
  if (!windows) return `${read("HOME") ?? input.home}/.local/bin`;
  const profile = read("USERPROFILE") ?? input.home;
  const localAppData = read("LOCALAPPDATA") ?? `${profile}\\AppData\\Local`;
  switch (driver) {
    case "claudeAgent":
      return `${profile}\\.local\\bin`;
    case "codex":
      return `${localAppData}\\Programs\\OpenAI\\Codex\\bin`;
    case "antigravity":
      return `${localAppData}\\agy\\bin`;
  }
}

export function vendorCliInstallDirectories(input: {
  readonly platform: NodeJS.Platform;
  readonly home: string;
  readonly env: NodeJS.ProcessEnv;
}): ReadonlyArray<string> {
  const drivers = Object.keys(VENDOR_CLI_INSTALL_SPECS).filter(isVendorCliInstallDriver);
  return [...new Set(drivers.map((driver) => vendorCliInstallDirectory(driver, input)))];
}
