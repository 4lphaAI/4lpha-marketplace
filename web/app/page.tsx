import { KitApp } from "@/components/KitApp";
import { bnbManagedHiresPaused } from "@/lib/bnb-managed-hires";

export const dynamic = "force-dynamic";

export default function Page() {
  return <KitApp managedHiresPaused={bnbManagedHiresPaused()} />;
}
