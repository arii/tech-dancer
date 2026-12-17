import type { VercelRequest, VercelResponse } from "@vercel/node";
import { resolveComparison, Ecosystem } from "./_lib/versions.js";
import { validateVersionFields } from "./_lib/versionGetRequest.js";

const MAX_BATCH_SIZE = 25;

interface BatchItem {
  ecosystem: Ecosystem;
  name?: string;
  candidate: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const items = req.body as unknown;

  if (!Array.isArray(items)) {
    return res.status(400).json({ error: "Body must be an array of query items" });
  }
  if (items.length > MAX_BATCH_SIZE) {
    return res.status(400).json({ error: `Batch size exceeds maximum of ${MAX_BATCH_SIZE} items` });
  }

  try {
    const results = await Promise.all(
      items.map(async (item: unknown) => {
        if (!item || typeof item !== "object") {
          return { error: "Item must be an object" };
        }
        const typedItem = item as Partial<BatchItem>;
        const ecosystem = typedItem.ecosystem;
        const name = typedItem.name;
        const candidate = typedItem.candidate;

        // Shared rules with the GET endpoints (#5072): untrusted JSON
        // is validated, never cast-and-trusted, before any upstream call.
        const validationError = validateVersionFields(ecosystem, name, candidate, true);
        if (validationError) {
          return { error: validationError, item };
        }

        try {
          const comparison = await resolveComparison(
            ecosystem as Ecosystem,
            candidate as string,
            name as string | undefined,
          );
          return comparison ?? { error: "Upstream lookup failed", ecosystem, name: name ?? null };
        } catch {
          return { error: "Internal processing error", ecosystem, name: name ?? null };
        }
      })
    );

    return res.status(200).json(results);
  } catch {
    return res.status(500).json({ error: "Batch processing failed" });
  }
}
