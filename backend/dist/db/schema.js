import { pgTable, varchar, text, timestamp, integer, boolean, uuid, pgEnum } from 'drizzle-orm/pg-core';
export const userRole = pgEnum('user_role', ['user', 'admin']);
export const campaignStatus = pgEnum('campaign_status', ['draft', 'active', 'paused', 'completed']);
export const leadStatus = pgEnum('lead_status', ['pending', 'contacted', 'responded', 'converted', 'pending_approval', 'do_not_contact']);
export const users = pgTable('users', {
    id: uuid('id').defaultRandom().primaryKey(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    name: varchar('name', { length: 255 }).notNull(),
    passwordHash: text('password_hash'),
    role: userRole('role').default('user').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});
export const campaigns = pgTable('campaigns', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    status: campaignStatus('status').default('draft').notNull(),
    totalLeads: integer('total_leads').default(0).notNull(),
    successfulLeads: integer('successful_leads').default(0).notNull(),
    responseRate: integer('response_rate').default(0).notNull(),
    progress: integer('progress').default(0).notNull(),
    description: text('description'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    connectionRequests: integer('connection_requests').default(0).notNull(),
    messages: integer('messages').default(0).notNull(),
});
export const leads = pgTable('leads', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    company: varchar('company', { length: 255 }).notNull(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id, { onDelete: 'cascade' }),
    status: leadStatus('status').default('pending').notNull(),
    lastContact: timestamp('last_contact', { withTimezone: true }),
    phone: varchar('phone', { length: 64 }),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    avatar: text('avatar'),
    activityLevel: integer('activity_level').default(1).notNull(),
    linkedinProfile: text('linkedin_profile'),
    connectionStatus: varchar('connection_status', { length: 64 }),
    invitationSent: boolean('invitation_sent').default(false).notNull(),
    messagesSent: integer('messages_sent').default(0).notNull(),
});
