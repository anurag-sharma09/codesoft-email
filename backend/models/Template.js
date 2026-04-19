import mongoose from 'mongoose';

const templateSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:        { type: String, required: true, trim: true },
  subject:     { type: String, trim: true, default: '' },
  htmlContent: { type: String, required: true },
  designState: { type: Object, default: {} },   // JSON state from the visual builder
  status:      { type: String, enum: ['draft', 'published'], default: 'draft' },
  sendCount:   { type: Number, default: 0 },
  category:    { type: String, default: 'General' },
}, { timestamps: true });

export default mongoose.model('Template', templateSchema);
