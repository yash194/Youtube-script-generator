// pages/api/generate.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const id = uuidv4(); // ✅ Generate unique ID for this script job
    const payload = { ...req.body, id }; // ✅ Attach ID to payload for n8n to use

    try {
      await fetch("https://primary-production-3a55.up.railway.app/webhook-test/043b128f-1fd9-4f08-9d80-c7041f8fb7d6", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // ✅ Return the ID to the frontend so it can use it in result page
      res.status(200).json({ id });
    } catch (err) {
      res.status(500).json({ error: "Webhook failed", details: err });
    }
  } else {
    res.status(405).json({ error: "Method Not Allowed" });
  }
}
