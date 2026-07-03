import LoadingSkeleton from "@/components/LoadingSkeleton";

export default function BlogLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <LoadingSkeleton count={6} />
    </div>
  );
}
