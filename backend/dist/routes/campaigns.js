import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { campaigns } from '../db/schema.js';
import { asc, desc, eq } from 'drizzle-orm';
import { requireAuth } from '../middleware/auth.js';
export const campaignsRouter = Router();
const createCampaignSchema = z.object({
    name: z.string().min(1),
    status: z.enum(['draft', 'active', 'paused', 'completed']).default('draft'),
    description: z.string().optional(),
});
const updateCampaignSchema = z.object({
    name: z.string().min(1).optional(),
    status: z.enum(['draft', 'active', 'paused', 'completed']).optional(),
    description: z.string().optional(),
    totalLeads: z.number().int().nonnegative().optional(),
    successfulLeads: z.number().int().nonnegative().optional(),
    responseRate: z.number().int().min(0).max(100).optional(),
    progress: z.number().int().min(0).max(100).optional(),
    connectionRequests: z.number().int().nonnegative().optional(),
    messages: z.number().int().nonnegative().optional(),
});
// List campaigns with filters and sorting
campaignsRouter.get('/', requireAuth, async (req, res) => {
    const status = req.query.status || 'all';
    const sort = req.query.sort || 'createdAt.desc';
    const [sortField, sortDir] = sort.split('.');
    const orderBy = sortDir === 'asc' ? asc(campaigns[sortField]) : desc(campaigns[sortField]);
    const where = status === 'all' ? undefined : eq(campaigns.status, status);
    const rows = await db.select().from(campaigns).where(where).orderBy(orderBy);
    res.json({ campaigns: rows });
});
// Get by id
campaignsRouter.get('/:id', requireAuth, async (req, res) => {
    const id = req.params.id;
    const row = await db.query.campaigns.findFirst({ where: eq(campaigns.id, id) });
    if (!row)
        return res.status(404).json({ error: 'Not found' });
    res.json({ campaign: row });
});
// Create
campaignsRouter.post('/', requireAuth, async (req, res) => {
    const parsed = createCampaignSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const [created] = await db.insert(campaigns).values(parsed.data).returning();
    res.status(201).json({ campaign: created });
});
// Update
campaignsRouter.patch('/:id', requireAuth, async (req, res) => {
    const parsed = updateCampaignSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const id = req.params.id;
    const [updated] = await db.update(campaigns).set(parsed.data).where(eq(campaigns.id, id)).returning();
    if (!updated)
        return res.status(404).json({ error: 'Not found' });
    res.json({ campaign: updated });
});
// Delete
campaignsRouter.delete('/:id', requireAuth, async (req, res) => {
    const id = req.params.id;
    const [deleted] = await db.delete(campaigns).where(eq(campaigns.id, id)).returning();
    if (!deleted)
        return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
});
