import Sidebar from "@/components/Sidebar";
import Toast from "@/components/Toast";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-gray-100">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Toast />
        <div className="flex-1 p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
