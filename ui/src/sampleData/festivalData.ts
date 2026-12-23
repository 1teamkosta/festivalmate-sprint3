import type { AddTag } from "../types/add-tag";
import type { Festival } from "../types/festival";
import type { Tag } from "../types/tag";
import { allTags, tags } from "./tagData";

const mainTag = tags[0];
const festival: Festival = {
  festivalNumber: 1,
  festivalName: "김천 김밥축제",
  mainTag: mainTag.tagName,
  color: mainTag.color,
  startDate: "26.10.30",
  endDate: "26.11.30",
  address: "김천 어디 큰 공원",
  progressStatus: "종료",
  contents: "김밥이 유명한 김천시에서 다양한 김밥을 맛볼 수 있는 축제입니다.\n입장료는 10,000원입니다. 많은 관심 바랍니다.",
};

export const festivals: Festival[] = [];
for (let i = 1; i <= 30; i++) {
  festivals.push({ ...festival, festivalNumber: i });
}

// 상세 화면에서 보여 주는 첫 번째 축제의 태그
export const festivalTags: AddTag[] = [
  { addTagNumber: 1, festivalNumber: 1, tagNumber: mainTag.tagNumber, isMain: 1 },
  { addTagNumber: 2, festivalNumber: 1, tagNumber: 9, isMain: 0 },
  { addTagNumber: 3, festivalNumber: 1, tagNumber: 10, isMain: 0 },
];

export const relatedTags: Tag[] = [];
for (const link of festivalTags) {
  if (link.isMain === 1) continue;
  const tag = allTags.find(item => item.tagNumber === link.tagNumber);
  if (tag) relatedTags.push(tag);
}
