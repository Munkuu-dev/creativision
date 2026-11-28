import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getNews } from "@/lib/services/news.service";
import { NewsForm } from "@/components/admin/NewsForm";
import { PageHeader } from "../../PageHeader";

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const item = await getNews((await params).id);
  if (!item) notFound();
  return (
    <>
      <PageHeader title="Edit article" />
      <NewsForm item={item} />
    </>
  );
}
