import express from 'express';
import nodemailer from 'nodemailer';
import Template from '../models/Template.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All template routes require authentication
router.use(protect);

// ─── GET /api/templates ───────────────────────────────────────────────────────
// Fetch all templates belonging to the logged-in user
router.get('/', async (req, res) => {
  try {
    const templates = await Template.find({ user: req.user._id }).sort('-createdAt');
    res.json(templates);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── GET /api/templates/stats ────────────────────────────────────────────────
// Aggregate dashboard statistics for the logged-in user
router.get('/stats', async (req, res) => {
  try {
    const userId = req.user._id;
    const [total, published, totalSent] = await Promise.all([
      Template.countDocuments({ user: userId }),
      Template.countDocuments({ user: userId, status: 'published' }),
      Template.aggregate([
        { $match: { user: userId } },
        { $group: { _id: null, sum: { $sum: '$sendCount' } } }
      ])
    ]);
    res.json({
      total,
      drafts: total - published,
      published,
      totalSent: totalSent[0]?.sum ?? 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── GET /api/templates/:id ──────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    if (!template) return res.status(404).json({ message: 'Template not found' });
    if (template.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });
    res.json(template);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── POST /api/templates ─────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, subject, htmlContent, designState, status, category } = req.body;
    if (!name || !htmlContent)
      return res.status(400).json({ message: 'Name and HTML content are required.' });

    const template = await Template.create({
      user: req.user._id,
      name,
      subject: subject || '',
      htmlContent,
      designState: designState || {},
      status: status || 'draft',
      category: category || 'General',
    });
    res.status(201).json(template);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PUT /api/templates/:id ──────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    if (!template) return res.status(404).json({ message: 'Template not found' });
    if (template.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });

    const updated = await Template.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── DELETE /api/templates/:id ───────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    if (!template) return res.status(404).json({ message: 'Template not found' });
    if (template.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized' });

    await template.deleteOne();
    res.json({ message: 'Template deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── POST /api/templates/send-email ─────────────────────────────────────────
// Send an email using a stored template
router.post('/send-email', async (req, res) => {
  const { templateId, recipientEmail, recipientName } = req.body;

  if (!templateId || !recipientEmail)
    return res.status(400).json({ message: 'templateId and recipientEmail are required.' });

  try {
    const template = await Template.findById(templateId);
    if (!template) return res.status(404).json({ message: 'Template not found.' });
    if (template.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: 'Not authorized.' });

    // Personalise the HTML: replace {{RecipientName}} placeholder
    const personalisedHtml = template.htmlContent.replace(/\{\{RecipientName\}\}/g, recipientName || 'there');

    // Create a Nodemailer transporter using environment variables
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST   || 'smtp.gmail.com',
      port:   Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from:    `"${process.env.SMTP_FROM_NAME || 'Nexus Platform'}" <${process.env.SMTP_USER}>`,
      to:      recipientEmail,
      subject: template.subject || 'A message from Nexus',
      html:    personalisedHtml,
    });

    // Increment the send counter
    await Template.findByIdAndUpdate(templateId, { $inc: { sendCount: 1 } });

    res.json({ message: `Email sent successfully to ${recipientEmail}.` });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send email.', error: err.message });
  }
});

export default router;
