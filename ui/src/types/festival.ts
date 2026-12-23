import type { Tag } from "./tag";

export interface Festival {
  festivalNumber: number;
  festivalName?: string;
  mainTag?: Tag["tagName"];
  color?: Tag["color"];
  startDate?: string | null;
  endDate?: string | null;
  progressStatus?: number;
  address?: string;
  contents?: string;
  imageUrl?: string | null;
  status?: number;
  addTag?: Tag[] ;
  festivalLike?: number;
  festivalReview?: number;
}
