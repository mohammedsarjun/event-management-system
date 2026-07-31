import mongoose, { Schema } from "mongoose";

const EventModel = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },
    startsAt: {
      type: Date,
      required: true,
    },
    endsAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const event = mongoose.model("events", EventModel);
export default event;
