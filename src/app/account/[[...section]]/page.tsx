import AccountApp from "@/features/customer/account-app";

export default async function AccountPage({ params }: { params: Promise<{ section?: string[] }> }) {
  const { section = [] } = await params;
  return <AccountApp section={section[0] ?? "overview"} />;
}
