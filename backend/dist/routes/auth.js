import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db/client.js';
import { users } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { SignJWT } from 'jose';
export const authRouter = Router();
const signupSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1),
    password: z.string().min(6),
});
const signinSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
export async function signToken(payload) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(process.env.JWT_SECRET));
}
authRouter.post('/sign-up', async (req, res) => {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { email, name, password } = parsed.data;
    const existing = await db.query.users.findFirst({ where: eq(users.email, email) });
    if (existing)
        return res.status(409).json({ error: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const [created] = await db.insert(users).values({ email, name, passwordHash }).returning();
    const token = await signToken({ sub: created.id, email: created.email });
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.json({ user: { id: created.id, email: created.email, name: created.name } });
});
authRouter.post('/sign-in', async (req, res) => {
    const parsed = signinSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { email, password } = parsed.data;
    const user = await db.query.users.findFirst({ where: eq(users.email, email) });
    if (!user || !user.passwordHash)
        return res.status(401).json({ error: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid)
        return res.status(401).json({ error: 'Invalid credentials' });
    const token = await signToken({ id: user.id, email: user.email });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: false, // ❌ set true if HTTPS
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
    return res.json({ user: { id: user.id, email: user.email, name: user.name } });
});
authRouter.post('/sign-out', async (req, res) => {
    res.clearCookie('token', { httpOnly: true, sameSite: 'lax', secure: false });
    return res.json({ success: true });
});
authRouter.get('/session', async (req, res) => {
    const token = req.cookies?.token ||
        (req.headers.authorization?.startsWith('Bearer ')
            ? req.headers.authorization.slice(7)
            : undefined);
    if (!token)
        return res.json({ user: null });
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        return res.json({ user: payload });
    }
    catch {
        return res.json({ user: null });
    }
});
