import { SiteNav } from "@/components/SiteNav";
import { CohortFeed } from "@/components/CohortFeed";

export default function FeedPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <CohortFeed />
    </div>
  );
}
