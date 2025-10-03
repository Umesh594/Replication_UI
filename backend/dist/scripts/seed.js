import 'dotenv/config';
import { db } from '../db/client.js';
import { users, campaigns, leads } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
async function seed() {
    console.log('Seeding database...');
    const email = 'demo@linkbird.ai';
    const existing = await db.query.users.findFirst({ where: eq(users.email, email) });
    if (!existing) {
        const passwordHash = await bcrypt.hash('password', 10);
        await db.insert(users).values({ email, name: 'Demo User', passwordHash });
    }
    // campaigns
    const [c1] = await db.insert(campaigns).values({ name: 'Just Herbs', status: 'active', totalLeads: 20, successfulLeads: 5, responseRate: 25, progress: 40, description: 'Herbal products outreach', connectionRequests: 19, messages: 12 }).returning();
    const [c2] = await db.insert(campaigns).values({ name: 'Juicy Chemistry', status: 'active', totalLeads: 11, successfulLeads: 3, responseRate: 21, progress: 30, description: 'Organic care outreach', connectionRequests: 11, messages: 8 }).returning();
    // leads minimal examples
    await db.insert(leads).values([
        { name: 'Om Satyarthy', email: 'om@example.com', company: 'Gynoveda', campaignId: c1.id, status: 'pending', activityLevel: 2 },
        { name: 'Dr. Bhuvaneshwari', email: 'bhuvan@example.com', company: 'Gynoveda', campaignId: c1.id, status: 'contacted', activityLevel: 3 },
        { name: 'Surdeep Singh', email: 'surdeep@example.com', company: 'Gynoveda', campaignId: c1.id, status: 'responded', activityLevel: 4 },
    ]);
    console.log('Seeding completed.');
}
seed().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
