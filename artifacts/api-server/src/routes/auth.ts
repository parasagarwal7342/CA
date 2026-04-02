import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, tenantsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { generateToken, requireAuth } from "../middlewares/auth";
import bcrypt from "bcryptjs";

const router = Router();

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "bad_request", message: "Email and password required" });
    return;
  }
  try {
    const users = await db
      .select({
        id: usersTable.id,
        email: usersTable.email,
        password: usersTable.password,
        name: usersTable.name,
        role: usersTable.role,
        tenantId: usersTable.tenantId,
        biometricHash: usersTable.biometricHash,
        quantumKeyId: usersTable.quantumKeyId,
        documentCount: usersTable.documentCount,
      })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    const user = users[0];
    if (!user) {
      res.status(401).json({ error: "unauthorized", message: "Invalid credentials" });
      return;
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      res.status(401).json({ error: "unauthorized", message: "Invalid credentials" });
      return;
    }

    let tenantName: string | undefined;
    if (user.tenantId) {
      const tenants = await db
        .select({ name: tenantsTable.name })
        .from(tenantsTable)
        .where(eq(tenantsTable.id, user.tenantId))
        .limit(1);
      tenantName = tenants[0]?.name;
    }

    const { password: _pw, ...safeUser } = user;
    const token = generateToken({ id: user.id, email: user.email, role: user.role, tenantId: user.tenantId ?? undefined });

    res.json({
      token,
      user: { ...safeUser, tenantName },
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal", message: "Server error" });
  }
});

router.get("/auth/me", requireAuth, async (req, res) => {
  try {
    const users = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, req.user!.id))
      .limit(1);
    const user = users[0];
    if (!user) {
      res.status(404).json({ error: "not_found" });
      return;
    }
    const { password: _pw, ...safeUser } = user;
    res.json(safeUser);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal" });
  }
});

export default router;
