export function bnbManagedHiresPaused(): boolean {
  const raw = process.env["BNB_MANAGED_HIRES_PAUSED"];
  if (raw === undefined || raw === "false") return false;
  if (raw === "true") return true;
  throw new Error('BNB_MANAGED_HIRES_PAUSED must be exactly "true" or "false".');
}
