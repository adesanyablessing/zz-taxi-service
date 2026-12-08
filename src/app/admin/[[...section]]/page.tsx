import AdminApp from "@/features/admin/admin-app";

export default async function AdminPage({ params }: { params: Promise<{ section?: string[] }> }) {
  const { section = [] } = await params;
  return <AdminApp section={section[0] ?? "overview"} />;
}
