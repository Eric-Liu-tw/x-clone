import { Schema, model, models } from "mongoose";

export interface IPostMedia {
  url: string;
  type: "image" | "video";
}

export interface IPost {
  authorId: string;
  content: string;
  media: IPostMedia[];
  createdAt?: Date;
  updatedAt?: Date;
}

const MediaSchema = new Schema<IPostMedia>(
  {
    url: { type: String, required: true },
    type: { type: String, enum: ["image", "video"], required: true },
  },
  { _id: false },
);

const PostSchema = new Schema<IPost>(
  {
    authorId: { type: String, required: true, index: true },
    content: { type: String, required: true, maxlength: 280 },
    media: { type: [MediaSchema], default: [] },
  },
  { timestamps: true },
);

PostSchema.index({ createdAt: -1 });

export const Post =
  models.Post<IPost> || model<IPost>("Post", PostSchema);
