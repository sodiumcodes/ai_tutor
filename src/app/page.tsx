// The single page of the app: header, tutoring workspace and footer.
import { SiteFooter } from "@/frontend/components/SiteFooter";
import { SiteHeader } from "@/frontend/components/SiteHeader";
import { TutorWorkspace } from "@/frontend/components/TutorWorkspace";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <TutorWorkspace />
      </main>
      <SiteFooter />
    </>
  );
}
