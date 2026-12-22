interface PageInfo {
  path: string;
  scrollY: number;
  previousKey?: string;
}

const pageKeyStart = "festivalmate:page-visit:";

export function readPage(pageKey: string): PageInfo | null {
  const savedPage = sessionStorage.getItem(pageKeyStart + pageKey);
  return savedPage ? JSON.parse(savedPage) : null;
}

export function savePage(pageKey: string, page: PageInfo) {
  sessionStorage.setItem(pageKeyStart + pageKey, JSON.stringify(page));
}
