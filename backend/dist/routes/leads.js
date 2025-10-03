import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { leads, campaigns } from '../db/schema.js';
import { and, desc, eq, gt, sql } from 'drizzle-orm';
import { requireAuth } from '../middleware/auth.js';
export const leadsRouter = Router();
const createLeadSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    company: z.string().min(1),
    campaignId: z.string().uuid(),
    status: z.enum(['pending', 'contacted', 'responded', 'converted', 'pending_approval', 'do_not_contact']).default('pending'),
    phone: z.string().optional(),
    notes: z.string().optional(),
});
const updateLeadSchema = z.object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    company: z.string().min(1).optional(),
    campaignId: z.string().uuid().optional(),
    status: z.enum(['pending', 'contacted', 'responded', 'converted', 'pending_approval', 'do_not_contact']).optional(),
    phone: z.string().optional(),
    notes: z.string().optional(),
    lastContact: z.coerce.date().optional(),
    activityLevel: z.number().int().min(1).max(5).optional(),
});
// Infinite list of leads with optional search and status filter
leadsRouter.get('/', requireAuth, async (req, res) => {
    const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
    const cursor = req.query.cursor || undefined; // use createdAt as cursor
    const q = req.query.q || '';
    const status = req.query.status || 'all';
    const where = [];
    if (status !== 'all')
        where.push(eq(leads.status, status));
    if (q)
        where.push(sql `(lower(${leads.name}) LIKE ${'%' + q.toLowerCase() + '%'} OR lower(${leads.email}) LIKE ${'%' + q.toLowerCase() + '%'} OR lower(${leads.company}) LIKE ${'%' + q.toLowerCase() + '%'})`);
    if (cursor)
        where.push(gt(leads.createdAt, new Date(cursor)));
    const rows = await db
        .select({
        id: leads.id,
        name: leads.name,
        email: leads.email,
        company: leads.company,
        campaignId: leads.campaignId,
        status: leads.status,
        lastContact: leads.lastContact,
        phone: leads.phone,
        notes: leads.notes,
        createdAt: leads.createdAt,
        avatar: leads.avatar,
        activityLevel: leads.activityLevel,
        linkedinProfile: leads.linkedinProfile,
        connectionStatus: leads.connectionStatus,
        invitationSent: leads.invitationSent,
        messagesSent: leads.messagesSent,
        campaignName: campaigns.name,
    })
        .from(leads)
        .leftJoin(campaigns, eq(leads.campaignId, campaigns.id))
        .where((where.length ? and(...where) : undefined))
        .orderBy(desc(leads.createdAt))
        .limit(limit + 1);
    let nextCursor = null;
    if (rows.length > limit) {
        const next = rows.pop();
        nextCursor = next.createdAt?.toISOString() || null;
    }
    res.json({ leads: rows, nextCursor });
});
// Get by id
leadsRouter.get('/:id', requireAuth, async (req, res) => {
    const id = req.params.id;
    const row = await db.query.leads.findFirst({ where: eq(leads.id, id) });
    if (!row)
        return res.status(404).json({ error: 'Not found' });
    res.json({ lead: row });
});
// Create
leadsRouter.post('/', requireAuth, async (req, res) => {
    const parsed = createLeadSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const [created] = await db.insert(leads).values(parsed.data).returning();
    res.status(201).json({ lead: created });
});
// Update
leadsRouter.patch('/:id', requireAuth, async (req, res) => {
    const parsed = updateLeadSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const id = req.params.id;
    const [updated] = await db.update(leads).set(parsed.data).where(eq(leads.id, id)).returning();
    if (!updated)
        return res.status(404).json({ error: 'Not found' });
    res.json({ lead: updated });
});
// Delete
leadsRouter.delete('/:id', requireAuth, async (req, res) => {
    const id = req.params.id;
    const [deleted] = await db.delete(leads).where(eq(leads.id, id)).returning();
    if (!deleted)
        return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
});
