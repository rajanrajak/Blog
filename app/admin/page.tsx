import type { Metadata } from "next";
import AdminLoginFlow from "@/components/admin/AdminLoginFlow";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin",
  description: `Secure sign-in for the ${SITE_NAME} admin panel.`,
};

export default function AdminPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <AdminLoginFlow />
      </div>
    </div>
  );
}
