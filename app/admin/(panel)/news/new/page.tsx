import { requireAdmin } from "@/lib/admin/auth";
import { NewsForm } from "@/components/admin/NewsForm";
import { PageHeader } from "../../PageHeader";

export default async function NewNewsPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Write article" />
      <NewsForm />
    </>
  );
}
