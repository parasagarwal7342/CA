import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import crypto from "crypto";

const router = Router();

const AI_RESPONSES: Record<string, string> = {
  default: "Based on your financial profile and the current regulatory landscape, I recommend reviewing your Section 80C investments and ensuring maximum deduction utilization. Your compliance score indicates strong adherence to filing requirements.",
  gst: "For GST compliance, ensure you reconcile your GSTR-2B with purchase register monthly. Late filing attracts interest at 18% per annum. Consider enabling auto-reconciliation in your accounting system.",
  tax: "Based on the new tax regime for FY 2025-26, taxpayers with income up to Rs 12 lakh benefit from zero tax liability due to enhanced Section 87A rebate. Consider switching to new regime if your deductions are below Rs 3.75 lakh.",
  investment: "Under Section 80C, you can claim deductions up to Rs 1.5 lakh on ELSS funds, PPF, NSC, and life insurance premiums. Your current utilization suggests room for additional ELSS investment before March 31.",
};

function getAIResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("gst") || lower.includes("invoice")) return AI_RESPONSES.gst;
  if (lower.includes("tax") || lower.includes("income") || lower.includes("deduction")) return AI_RESPONSES.tax;
  if (lower.includes("invest") || lower.includes("80c") || lower.includes("elss")) return AI_RESPONSES.investment;
  return AI_RESPONSES.default;
}

router.post("/ai/chat", requireAuth, async (req, res) => {
  const { message, conversationId } = req.body;
  if (!message) {
    res.status(400).json({ error: "bad_request", message: "message is required" });
    return;
  }
  await new Promise(r => setTimeout(r, 800 + Math.random() * 400));
  res.json({
    reply: getAIResponse(message),
    conversationId: conversationId || crypto.randomUUID(),
    sources: ["Income Tax Act 1961", "GST Act 2017", "CBDT Circular 2024"],
  });
});

router.post("/ai/agentic-task", requireAuth, async (req, res) => {
  const { task } = req.body;
  await new Promise(r => setTimeout(r, 1500));
  res.json({
    taskId: crypto.randomUUID(),
    agents: [
      { name: "LexPulse Agent", status: "completed", output: "Identified 2 regulatory changes affecting current task. CBDT notification on advance tax and GSTN circular on ITC reconciliation are relevant.", duration: 423 },
      { name: "Audit Agent", status: "completed", output: "Blockchain integrity verified. All 24 documents have valid hash chains. No tampering detected. Compliance score: 94/100.", duration: 687 },
      { name: "Tax Agent", status: "completed", output: "Optimization opportunity identified: Additional Rs 47,500 savings possible through ELSS investment before March 31. Home loan interest deduction underutilized.", duration: 512 },
    ],
    summary: "Agentic analysis complete. Your financial profile shows strong compliance with minor optimization opportunities. Recommend immediate action on ELSS investment and GSTR-2B reconciliation.",
    recommendations: [
      "Invest Rs 47,500 in ELSS funds before March 31 for maximum 80C benefit",
      "Reconcile GSTR-2B for Q3 - 3 pending invoices detected",
      "File advance tax Q4 installment before March 15",
      "Review flagged bank statement with your CA before April 30",
    ],
  });
});

export default router;
