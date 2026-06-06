import { SiteNav } from "@/components/SiteNav";
import { PathMobile } from "@/components/PathMobile";

export default function PathPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteNav />
      <PathMobile />
    </div>
  );
}
