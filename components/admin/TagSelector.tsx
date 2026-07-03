"use client";

import { useMemo, useState, useTransition } from "react";
import { createTagQuickAction } from "@/actions/tag";
import TagBadge from "@/components/TagBadge";

export interface TagOption {
  id: number;
  name: string;
  slug: string;
  color: string | null;
}

interface TagSelectorProps {
  tags: TagOption[];
  selectedIds?: number[];
}

export default function TagSelector({ tags, selectedIds = [] }: TagSelectorProps) {
  const [availableTags, setAvailableTags] = useState(tags);
  const [selected, setSelected] = useState<number[]>(selectedIds);
  const [search, setSearch] = useState("");
  const [newTagName, setNewTagName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredTags = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return availableTags;
    return availableTags.filter(
      (tag) =>
        tag.name.toLowerCase().includes(query) ||
        tag.slug.toLowerCase().includes(query),
    );
  }, [availableTags, search]);

  const selectedTags = availableTags.filter((tag) => selected.includes(tag.id));

  const toggleTag = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const removeTag = (id: number) => {
    setSelected((prev) => prev.filter((item) => item !== id));
  };

  const handleCreateTag = () => {
    const name = newTagName.trim();
    if (!name) return;

    startTransition(async () => {
      setError(null);
      const result = await createTagQuickAction(name);
      if (result.error || !result.id) {
        setError(result.error ?? "Failed to create tag.");
        return;
      }

      const created: TagOption = {
        id: result.id,
        name: result.name!,
        slug: result.slug!,
        color: result.color ?? "#6366f1",
      };

      setAvailableTags((prev) =>
        [...prev.filter((tag) => tag.id !== created.id), created].sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
      );
      setSelected((prev) => [...new Set([...prev, created.id])]);
      setNewTagName("");
      setSearch("");
    });
  };

  return (
    <div className="space-y-3">
      {selected.map((id) => (
        <input key={id} type="hidden" name="tagIds" value={id} />
      ))}

      {selectedTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedTags.map((tag) => (
            <button
              key={tag.id}
              type="button"
              onClick={() => removeTag(tag.id)}
              className="group inline-flex items-center gap-1"
              title={`Remove ${tag.name}`}
            >
              <TagBadge tag={tag} linked={false} prefix="" />
              <span className="text-xs text-gray-400 group-hover:text-red-500">
                ×
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="rounded-lg border border-gray-300 p-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tags..."
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />

        <div className="mt-3 max-h-40 space-y-1 overflow-y-auto">
          {filteredTags.length === 0 ? (
            <p className="px-2 py-1 text-sm text-gray-500">No tags found.</p>
          ) : (
            filteredTags.map((tag) => (
              <label
                key={tag.id}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(tag.id)}
                  onChange={() => toggleTag(tag.id)}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <TagBadge tag={tag} linked={false} prefix="" size="sm" />
              </label>
            ))
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={newTagName}
          onChange={(e) => setNewTagName(e.target.value)}
          placeholder="Create new tag..."
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
        <button
          type="button"
          onClick={handleCreateTag}
          disabled={isPending || !newTagName.trim()}
          className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-50"
        >
          {isPending ? "Adding..." : "Add Tag"}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <p className="text-xs text-gray-500">
        Select multiple tags or create a new one inline.
      </p>
    </div>
  );
}
