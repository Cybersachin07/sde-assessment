"use server";

export async function submitRSVP(formData: FormData) {
  const email = formData.get("email");

  if (!email || typeof email !== "string") {
    throw new Error("Email is required");
  }

  const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY!;
  const BASE_ID = process.env.AIRTABLE_BASE_ID!;
  const TABLE_NAME = process.env.AIRTABLE_TABLE_NAME!;

  const url = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`;

  const payload = {
    records: [
      {
        fields: {
          Email: email,
        },
      },
    ],
  };

  console.log("➡️ Sending RSVP to Airtable:", payload);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${AIRTABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  console.log("⬅️ Airtable response:", data);

  if (!res.ok) {
    throw new Error(data.error?.message || "Airtable error");
  }

  return { success: true };
}
