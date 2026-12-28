import { Plus_Jakarta_Sans } from "next/font/google";
import { redirect } from "next/navigation";
import ApplyForm from "@/components/portal/apply-form";
import ApplyHeader from "@/components/portal/apply-header";
import { PortalDown } from "@/components/portal/page-band";
import PageSchema from "@/components/shared/page-schema";
import { metadataFor } from "@/lib/page-seo";
import { getMeta, getSession } from "@/lib/portal/server";
import type { Meta, Session } from "@/lib/portal/types";

export const metadata = metadataFor("applyEditor");

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const dynamic = "force-dynamic";

export default async function ApplyEditorPage() {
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
      <PageSchema page="applyEditor" />
      <ApplyHeader
        role="editor"
        description="Share your work and join our network. Cut clips for creators and get paid for the views they earn"
      />
      <div className="mx-auto flex max-w-[1192px] flex-col gap-10 px-5 pb-20 lg:pt-12">
        <ApplyForm role="editor" meta={meta} />
      </div>
    </main>
  );
}
