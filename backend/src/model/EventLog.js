import mongoose, { Schema } from "mongoose";

const EventSnapshotSchema = new Schema(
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
    _id: false,
  },
);

const EventLogSchema = new Schema(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "events",
      required: true,
    },
    actorType: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
      required: true,
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "users",
    },
    action: {
      type: String,
      enum: ["CREATE", "UPDATE"],
      default: "UPDATE",
    },

    after: {
      type: EventSnapshotSchema,
    },
    before: {
      type: EventSnapshotSchema,
    },
  },
  {
    timestamps: true,
  },
);

const eventLog = mongoose.model("event_logs", EventLogSchema);
export default eventLog;
