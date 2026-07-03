import type { Metadata } from "next";
import PromptEditor from "@/components/PromptEditor";
import { getCategoriesForSelect } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AI Workspace",
  description: "Create AI prompts optimized for ChatGPT, Claude, GitHub Copilot, and Cursor.",
  alternates: { canonical: `${SITE_URL}/workspace` },
};

export default async function WorkspacePage() {
  const categories = await getCategoriesForSelect();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Workspace</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Create a new prompt and choose which AI platform it is optimized for.
        </p>
      </header>

      {categories.length === 0 ? (
        <p className="text-gray-600">No categories available. Add categories in the admin panel first.</p>
      ) : (
        <PromptEditor categories={categories} />
      )}
    </div>
  );
}
