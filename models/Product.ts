import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  image: string;
}

const ProductSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    price: Number,
    image: String,
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model<IProduct>('Product', ProductSchema);
