import { Plus_Jakarta_Sans } from "next/font/google";
import { redirect } from "next/navigation";
import ApplyForm from "@/components/portal/apply-form";
import ApplyHeader from "@/components/portal/apply-header";
import { PortalDown } from "@/components/portal/page-band";
import PageSchema from "@/components/shared/page-schema";
import { metadataFor } from "@/lib/page-seo";
import { getMeta, getSession } from "@/lib/portal/server";
import type { Meta, Session } from "@/lib/portal/types";

export const metadata = metadataFor("applyCreator");

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const dynamic = "force-dynamic";

export default async function ApplyCreatorPage() {
  let session: Session | null;
  let meta: Meta;
  try {
    [session, meta] = await Promise.all([getSession(), getMeta()]);
  } catch {
    return <PortalDown />;
  }
  if (session) redirect("/dashboard");

  return (
    <main className={`${jakarta.className} relative bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px]`}>
      <PageSchema page="applyCreator" />
      <ApplyHeader
        role="creator"
        description="Tell us about your channel and we'll set you up to reach new audiences. It takes about 2 minutes, and nothing posts without your approval."
      />
      <div className="mx-auto max-w-[1192px] px-5 pb-20 lg:pt-12">
        <ApplyForm role="creator" meta={meta} />
      </div>
    </main>
  );
}
