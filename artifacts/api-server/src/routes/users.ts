import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, userProfilesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/users", requireAuth, async (req, res) => {
  const role = req.user!.role;
  if (role !== "owner" && role !== "firm") {
    res.status(403).json({ error: "forbidden" });
    return;
  }
  try {
    const users = await db
      .select({
        id: usersTable.id,
        email: usersTable.email,
        name: usersTable.name,
        role: usersTable.role,
        tenantId: usersTable.tenantId,
        documentCount: usersTable.documentCount,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .orderBy(desc(usersTable.createdAt));
    res.json(users);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal" });
  }
});

router.get("/users/profile", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const profiles = await db
      .select()
      .from(userProfilesTable)
      .where(eq(userProfilesTable.userId, userId))
      .limit(1);
    if (profiles.length) {
      res.json(profiles[0]);
    } else {
      res.json({
        userId,
        section80c: 150000,
        section80d: 25000,
        homeLoanInterest: 0,
        panNumber: "AAABC1234D",
        gstin: null,
      });
    }
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal" });
  }
});

export default router;
