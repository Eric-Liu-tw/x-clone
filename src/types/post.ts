export type MediaType = "image" | "video";

export interface PostMedia {
  url: string;
  type: MediaType;
}

export interface PostAuthor {
  id: string;
  name: string;
  username: string;
  image?: string;
}

export interface PostDTO {
  id: string;
  content: string;
  media: PostMedia[];
  createdAt: string;
  author: PostAuthor;
}
