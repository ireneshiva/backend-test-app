import { Schema, model } from "mongoose";

const articleSchema = new Schema(
  {
    title: {
      type: String,
      required: true
    },

    body: {
      type: String,
      required: true
    },

    hashtags: [
      {
        type: String,
        default: []
      }
    ],

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    author: {
      type: String,
      required: true
    },

  },
  {
    timestamps: true
  }
);

export default model("Article", articleSchema);