import PublicRoute from "@/components/public-route";

export default async function PublicPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return <PublicRoute slug={slug} />;
}
