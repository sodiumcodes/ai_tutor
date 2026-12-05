// The single page of the app: header, tutoring workspace and footer.
import { SiteFooter } from "@/frontend/components/SiteFooter";
import { SiteHeader } from "@/frontend/components/SiteHeader";
import { TutorWorkspace } from "@/frontend/components/TutorWorkspace";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Kept for screen readers and page structure; the page opens straight onto the practice area. */}
        <h1 className="sr-only">Binary Search practice with an AI tutor</h1>
        <TutorWorkspace />
      </main>
      <SiteFooter />
    </>
  );
}
