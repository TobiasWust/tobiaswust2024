import type { Metadata } from "next";
import { alternatesFor } from "../../../i18n/config";

// the page itself is a client component, so its metadata lives here
export const metadata: Metadata = { alternates: alternatesFor("/achievements") };

export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
