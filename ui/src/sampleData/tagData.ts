import type { Tag } from "../types/tag";

export const tags: Tag[] = [
  { tagNumber: 1, tagName: "음식", color: "var(--color-lime-pastel)" },
  { tagNumber: 2, tagName: "전통 / 문화" },
];

export const filterTags: Tag[] = [
  { tagNumber: 3, tagName: "자연" },
  { tagNumber: 4, tagName: "꽃" },
  { tagNumber: 5, tagName: "미디어아트" },
  { tagNumber: 6, tagName: "공연 / 예술" },
  { tagNumber: 7, tagName: "데이트코스" },
  ...tags,
  { tagNumber: 8, tagName: "야경" },
];

export const selectedTags: number[] = [3, 4, 7];

export const allTags: Tag[] = [
  ...filterTags,
  { tagNumber: 9, tagName: "가족", color: "var(--color-pink-pastel)" },
  { tagNumber: 10, tagName: "친구", color: "var(--color-lemon-pastel)" },
  { tagNumber: 11, tagName: "영유아" },
];
