/*Wraps the Google Books API and normalizes results into a shape our UI
and database consume the same way, regardless of source.
Manual entry (source: "manual") is handled separately in the add-book form
and never touches this file.*/

export type NormalizedBook = {
  externalId: string;
  source: "google";
  title: string;
  author: string;
  coverUrl: string | null;
  pageCount: number | null;
  description: string | null;
};

type GoogleBooksItem = {
  id: string;
  volumeInfo: {
    title?: string;
    authors?: string[];
    imageLinks?: { thumbnail?: string };
    pageCount?: number;
    description?: string;
  };
};

export async function searchBooks(query: string): Promise<NormalizedBook[]> {
  if (!query.trim()) return [];

  const url = new URL("https://www.googleapis.com/books/v1/volumes");
  url.searchParams.set("q", query);
  url.searchParams.set("maxResults", "20");

  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  if (apiKey) url.searchParams.set("key", apiKey);

  const res = await fetch(url.toString());

  if (!res.ok) {
    throw new Error(`Google Books API error: ${res.status}`);
  }

  const data = (await res.json()) as { items?: GoogleBooksItem[] };

  return (data.items ?? [])
    .filter((item) => item.volumeInfo?.title)
    .map((item) => ({
      externalId: item.id,
      source: "google" as const,
      title: item.volumeInfo.title!,
      author: item.volumeInfo.authors?.join(", ") ?? "Unknown author",
      coverUrl: item.volumeInfo.imageLinks?.thumbnail?.replace("http:", "https:") ?? null,
      pageCount: item.volumeInfo.pageCount ?? null,
      description: item.volumeInfo.description ?? null,
    }));
}
