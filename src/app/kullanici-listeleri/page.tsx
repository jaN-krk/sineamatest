import { AccountPage } from "@/components/account-page";

export const dynamic = "force-dynamic";

export default function UserListsPage() {
  return <AccountPage title="Kullanıcı Listeleri" mode="lists" />;
}
