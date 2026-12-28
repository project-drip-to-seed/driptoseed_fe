import { Plus_Jakarta_Sans } from "next/font/google";
import { redirect } from "next/navigation";
import JoinCta from "@/components/creators/join-cta";
import LoginForm from "@/components/portal/login-form";
import { PortalDown } from "@/components/portal/page-band";
import { metadataFor } from "@/lib/page-seo";
import { dashboardPath, getSession } from "@/lib/portal/server";
import type { Session } from "@/lib/portal/types";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

// Kept out of search results; its own canonical so it never claims to be the home page.
export const metadata = metadataFor("login");

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  let session: Session | null;
  try {
    session = await getSession();
  } catch {
    return <PortalDown />;
  }
  if (session) redirect(dashboardPath(session.user.role));

  return (
    <main className={`${jakarta.className} relative bg-white`}>
      <section className="bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-[30px] pb-[60px] pt-[140px] lg:px-20 lg:pb-20 lg:pt-[208px]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-10 lg:flex-row">
          <div className="flex w-full flex-1 flex-col gap-2 text-left">
            <h1 className="text-5xl font-bold leading-[1.25] text-[#780AC1]">Welcome back</h1>
            <p className="text-2xl leading-[1.4] text-black sm:text-lg lg:text-xl">
              Log in to your Drip dashboard to review clips, track views and manage your earnings
            </p>
          </div>
          <div className="w-full max-w-[433px]">
            <LoginForm />
          </div>
        </div>
      </section>
      <JoinCta
        title="Drip Helping Creators Reach Larger Audience"
        text="Have you started your journey yet?"
        action="Apply as a creator"
        href="/apply/creator"
        second={{ action: "Apply as an editor", href: "/apply/editor" }}
      />
    </main>
  );
}
