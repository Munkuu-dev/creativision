import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getProduct } from "@/lib/services/product.service";
import { ProductForm } from "@/components/admin/ProductForm";
import { PageHeader } from "../../PageHeader";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const product = await getProduct((await params).id);
  if (!product) notFound();
  return (
    <>
      <PageHeader title="Edit product" />
      <ProductForm product={product} />
    </>
  );
}
