import { Schema, model, Document } from 'mongoose';

export interface IChat extends Document {
  participants: string[]; // array of user IDs
  chatType: 'single' | 'group';
  groupName?: string;
  groupAvatar?: string;
  messages: string[]; // array of message IDs
}

const chatSchema = new Schema<IChat>({
  participants: { type: [String], required: true },
  chatType: { type: String, enum: ['single', 'group'], default: 'single' },
  groupName: { type: String },
  groupAvatar: { type: String },
  messages: { type: [String], default: [] },
}, { timestamps: true });

export default model<IChat>('Chat', chatSchema);
