interface FestivalSearch {
  page? : number;
  searchBy? : string | null;
  keyword? : string | null;
  progressStatus? : 0 | 1 | 2 | null;
  tagNumbers? : number[];
  sortType?: string;
  sortDirection? : string;
}

const festivalSearchKey = "festivalmate:festival-search";

export function readFestivalSearch(): FestivalSearch | null {
  const savedSearch = sessionStorage.getItem(festivalSearchKey);
  return savedSearch ? JSON.parse(savedSearch) : null;
}

export function saveFestivalSearch(search: FestivalSearch) {
  sessionStorage.setItem(festivalSearchKey, JSON.stringify(search));
}
