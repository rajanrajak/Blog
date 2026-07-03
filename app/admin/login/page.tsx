import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Login",
  description: `Sign in to the ${SITE_NAME} admin panel.`,
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to manage posts and categories.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
