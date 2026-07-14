"use client";

import { useState } from "react";
import Image from "next/image";
import { addBookFromSearch } from "@/app/actions/books";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import type { NormalizedBook } from "@/lib/books-api";

export function BookSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<NormalizedBook[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim() || isSearching) return;

    setIsSearching(true);
    setError(null);

    try {
      const res = await fetch(`/api/books/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        setResults([]);
      } else {
        setResults(data.results);
      }
    } catch {
      setError("Couldn't reach the search service. Check your connection and try again.");
    } finally {
      setIsSearching(false);
      setSearched(true);
    }
  }

  async function handleAdd(book: NormalizedBook) {
    setAddingId(book.externalId);
    try {
      await addBookFromSearch(book);
    } finally {
      setAddingId(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="flex-1">
          <FormField
            label="Search by title or author"
            name="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Dune, or Frank Herbert"
            disabled={isSearching}
          />
        </div>
        <Button type="submit" loading={isSearching} className="self-end">
          Search
        </Button>
      </form>

      {error && <p className="text-sm text-danger">{error}</p>}

      {searched && !isSearching && !error && results.length === 0 && (
        <p className="text-sm text-ink-muted">
          No matches. You can add this book by hand instead — see the form below.
        </p>
      )}

      {results.length > 0 && (
        <ul className="flex flex-col gap-3">
          {results.map((book) => (
            <li
              key={book.externalId}
              className="flex items-center gap-4 rounded-lg border border-border bg-surface p-3"
            >
              <div className="relative h-16 w-11 flex-shrink-0 overflow-hidden rounded bg-surface-raised">
                {book.coverUrl && (
                  <Image src={book.coverUrl} alt="" fill sizes="44px" className="object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-semibold text-ink">{book.title}</p>
                <p className="truncate text-xs text-ink-muted">{book.author}</p>
              </div>
              <Button
                type="button"
                variant="secondary"
                loading={addingId === book.externalId}
                disabled={addingId !== null}
                onClick={() => handleAdd(book)}
              >
                Add
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
