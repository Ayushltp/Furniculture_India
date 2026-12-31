export interface EnquiryRecord {
  id: string;
  type: "contact" | "b2b" | "custom-design" | "newsletter";
  createdAt: string;
  name?: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  category?: string;
  quantity?: string;
  dimensions?: string;
  style?: string;
  finish?: string;
  message?: string;
  referenceFileName?: string;
  consent?: boolean;
}

export async function saveEnquiryToSupabase(record: EnquiryRecord): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return false;

  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      id: record.id,
      type: record.type,
      created_at: record.createdAt,
      payload: record,
    }),
  });

  return response.ok;
}
