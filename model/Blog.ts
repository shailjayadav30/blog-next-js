import mongoose, { Schema,  model, models } from "mongoose";

export interface IBlog {
  _id?: mongoose.Types.ObjectId;
  title: string;
  subTitle?: string;
  image?: string;
  content: string;
  slug: string;
  author: mongoose.Types.ObjectId;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    subTitle: { type: String, trim: true },
    image: { type: String },
    content: { type: String, required: true },
    slug: { type: String, required: true, unique: true, trim: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    published: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Blog = models?.Blog || model<IBlog>("Blog", BlogSchema);

export default Blog;
