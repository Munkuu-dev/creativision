import { requireAdmin } from "@/lib/admin/auth";
import { ProductForm } from "@/components/admin/ProductForm";
import { PageHeader } from "../../PageHeader";

export default async function NewProductPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add product" />
      <ProductForm />
    </>
  );
}
