import { notFound } from "next/navigation";
import { getWatchBySlug } from "@/store/watches";
import ProductDetail from "@/component/ProductDetail";

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const watch = getWatchBySlug(slug);
  if (!watch) notFound();
  return <ProductDetail name={watch.name} />;
}
