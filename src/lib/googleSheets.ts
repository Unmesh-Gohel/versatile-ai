import { JWT } from "google-auth-library";

const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";

export type ContactLeadRow = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service?: string;
  message: string;
};

function getSheetsConfig():
  | { spreadsheetId: string; rangeA1: string; credentials: Record<string, unknown> }
  | null {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (!spreadsheetId || !rawJson) return null;

  let credentials: Record<string, unknown>;
  try {
    credentials = JSON.parse(rawJson) as Record<string, unknown>;
  } catch {
    console.error("Google Sheets: GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON");
    return null;
  }

  if (
    typeof credentials.client_email !== "string" ||
    typeof credentials.private_key !== "string"
  ) {
    console.error("Google Sheets: service account JSON missing client_email or private_key");
    return null;
  }

  const tab = process.env.GOOGLE_SHEETS_TAB?.trim() || "Sheet1";
  // Append rows after the table; first row can be headers (Timestamp, Name, Email, …)
  const rangeA1 = `${tab}!A:G`;

  return { spreadsheetId, rangeA1, credentials };
}

/**
 * Appends one row to the configured spreadsheet. Best-effort: throws on failure so callers can log.
 * Requires the sheet to be shared with the service account email (Editor).
 */
/** Appends the lead. Returns false when Sheets is not configured, true when the row was written. */
export async function appendContactLeadRow(lead: ContactLeadRow): Promise<boolean> {
  const config = getSheetsConfig();
  if (!config) return false;

  const key =
    typeof config.credentials.private_key === "string"
      ? config.credentials.private_key.replace(/\\n/g, "\n")
      : "";

  const client = new JWT({
    email: String(config.credentials.client_email),
    key,
    scopes: [SHEETS_SCOPE],
  });

  const { token } = await client.getAccessToken();
  if (!token) throw new Error("No access token from Google auth");

  const timestamp = new Date().toISOString();
  const values = [
    [
      timestamp,
      lead.name,
      lead.email,
      lead.company ?? "",
      lead.phone ?? "",
      lead.service ?? "",
      lead.message,
    ],
  ];

  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(config.spreadsheetId)}/values/${encodeURIComponent(config.rangeA1)}:append`
  );
  url.searchParams.set("valueInputOption", "USER_ENTERED");
  url.searchParams.set("insertDataOption", "INSERT_ROWS");

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Sheets API ${res.status}: ${text.slice(0, 500)}`);
  }
  return true;
}
