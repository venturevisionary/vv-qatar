import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HomePage } from "@/components/sections/home-page";
import { withCanonical } from "@/lib/seo";

export const metadata = withCanonical("/");

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}
