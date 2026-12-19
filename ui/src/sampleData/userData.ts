import type { Account } from "../types/account";
import type { ChoiceTag } from "../types/choice-tag";
import type { Festival } from "../types/festival";
import type { FestivalLike } from "../types/festival-like";
import type { FestivalReview } from "../types/festival-review";
import type { Tag } from "../types/tag";
import { festivals } from "./festivalData";
import { allTags } from "./tagData";

export const profile: Account = {
  accountNumber: 7,
  nickname: "축제메이트닉네임",
  popularity: -999,
};

const accountNumber = profile.accountNumber;

export const choiceTags: ChoiceTag[] = [
  { choiceTagNumber: 1, accountNumber, tagNumber: 3 },
  { choiceTagNumber: 2, accountNumber, tagNumber: 4 },
  { choiceTagNumber: 3, accountNumber, tagNumber: 5 },
  { choiceTagNumber: 4, accountNumber, tagNumber: 11 },
  { choiceTagNumber: 5, accountNumber, tagNumber: 6 },
  { choiceTagNumber: 6, accountNumber, tagNumber: 7 },
  { choiceTagNumber: 7, accountNumber, tagNumber: 1 },
  { choiceTagNumber: 8, accountNumber, tagNumber: 2 },
  { choiceTagNumber: 9, accountNumber, tagNumber: 8 },
];

export const likes: FestivalLike[] = [];
export const reviews: FestivalReview[] = [];
for (let i = 1; i <= 12; i++) {
  likes.push({ festivalLikeNumber: i, accountNumber, festivalNumber: i });
  reviews.push({ reviewNumber: i, accountNumber, festivalNumber: i + 2 });
}

export const profileTags: Tag[] = [];
for (const choice of choiceTags) {
  const tag = allTags.find(item => item.tagNumber === choice.tagNumber);
  if (tag) profileTags.push(tag);
}

export const likedFestivals: Festival[] = [];
export const reviewedFestivals: Festival[] = [];
for (const festival of festivals) {
  if (likes.some(like => like.festivalNumber === festival.festivalNumber)) {
    likedFestivals.push(festival);
  }
  if (reviews.some(review => review.festivalNumber === festival.festivalNumber)) {
    reviewedFestivals.push(festival);
  }
}
