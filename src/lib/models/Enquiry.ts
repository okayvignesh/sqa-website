import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';
import { BUYERS, ENQUIRY_KINDS, ENQUIRY_REGIONS, ENQUIRY_STATUSES } from '../enquiryFields';

/* One row per person who asked for a demo or sent a message from the website.
   The sales team works these from /admin/enquiries: owner, status and notes. */

const HistorySchema = new Schema(
  {
    at: { type: Date, default: () => new Date() },
    by: { type: String, default: 'website' },
    text: { type: String, required: true },
  },
  { _id: false },
);

const EnquirySchema = new Schema(
  {
    reference: { type: String, required: true, unique: true, index: true },
    kind: { type: String, enum: ENQUIRY_KINDS, default: 'demo', index: true },

    // who the licence is for: a company (enterprise licence) or one person (individual licence)
    buyer: { type: String, enum: BUYERS, default: 'company', index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    company: { type: String, default: '' },
    phone: { type: String, default: '' },
    message: { type: String, default: '' },
    // the browser's time zone, and the sales region guessed from it (the team can correct it)
    timezone: { type: String, default: '' },
    region: { type: String, enum: ENQUIRY_REGIONS, default: 'Other', index: true },

    // where on the site the enquiry came from
    source: { type: String, default: '' },
    pageUrl: { type: String, default: '' },
    referrer: { type: String, default: '' },
    utm: {
      source: { type: String, default: '' },
      medium: { type: String, default: '' },
      campaign: { type: String, default: '' },
    },

    // worked by the team
    status: { type: String, enum: ENQUIRY_STATUSES, default: 'New', index: true },
    owner: { type: String, default: '' },
    notes: { type: String, default: '' },
    slotBookedAt: { type: Date, default: null },
    notified: { type: Boolean, default: false },
    // Looked like a script (hidden field filled, or sent within two seconds). Kept, not dropped,
    // in case it was a person after all; hidden in the admin list until asked for.
    suspect: { type: Boolean, default: false, index: true },
    history: { type: [HistorySchema], default: [] },
  },
  { timestamps: true },
);

export type EnquiryDoc = InferSchemaType<typeof EnquirySchema> & { _id: string; createdAt: Date; updatedAt: Date };

export const Enquiry: Model<EnquiryDoc> =
  (mongoose.models.Enquiry as Model<EnquiryDoc>) || mongoose.model<EnquiryDoc>('Enquiry', EnquirySchema);
