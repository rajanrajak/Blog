import Sidebar from "@/components/Sidebar";
import Toast from "@/components/Toast";
import AdminTabSession from "@/components/admin/AdminTabSession";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-gray-100">
      <AdminTabSession />
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Toast />
        <div className="flex-1 p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
