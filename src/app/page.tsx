// The single page of the app: header, introduction, tutoring workspace and footer.
import { Hero } from "@/frontend/components/Hero";
import { SiteFooter } from "@/frontend/components/SiteFooter";
import { SiteHeader } from "@/frontend/components/SiteHeader";
import { TutorWorkspace } from "@/frontend/components/TutorWorkspace";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TutorWorkspace />
      </main>
      <SiteFooter />
    </>
  );
}
