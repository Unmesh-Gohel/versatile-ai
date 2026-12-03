/**
 * GoHighLevel API v2 Client
 *
 * Environment variables required:
 *   GHL_API_KEY       — your GHL API key
 *   GHL_LOCATION_ID   — the GHL location/sub-account ID
 */

const GHL_BASE_URL = process.env.GHL_BASE_URL || "https://services.leadconnectorhq.com";

type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyName?: string;
  tags?: string[];
  source?: string;
  customFields?: { key: string; value: string }[];
};

type OpportunityPayload = {
  pipelineId: string;
  stageId: string;
  contactId: string;
  name: string;
  monetaryValue?: number;
  source?: string;
};

async function ghlFetch(path: string, options: RequestInit = {}) {
  const apiKey = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;

  if (!apiKey || !locationId) {
    throw new Error(
      "GoHighLevel is not configured. Set GHL_API_KEY and GHL_LOCATION_ID."
    );
  }

  const res = await fetch(`${GHL_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      Version: "2021-07-28",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`GHL API error (${res.status}): ${error}`);
  }

  return res.json();
}

export function ghlConfigured() {
  return Boolean(process.env.GHL_API_KEY && process.env.GHL_LOCATION_ID);
}

export const ghlClient = {
  /**
   * Create the contact, or update it if the email/phone already exists.
   * Plain create fails on repeat leads when the location blocks duplicates.
   */
  async upsertContact(data: ContactPayload): Promise<{ contact?: { id?: string }; new?: boolean }> {
    const locationId = process.env.GHL_LOCATION_ID;
    return ghlFetch("/contacts/upsert", {
      method: "POST",
      body: JSON.stringify({ locationId, ...data }),
    });
  },

  async addNote(contactId: string, body: string) {
    return ghlFetch(`/contacts/${contactId}/notes`, {
      method: "POST",
      body: JSON.stringify({ body }),
    });
  },

  /** Read-only check that the key and location work. Creates nothing. */
  async ping() {
    const locationId = process.env.GHL_LOCATION_ID;
    return ghlFetch(`/contacts/?locationId=${locationId}&limit=1`);
  },

  async createContact(data: ContactPayload) {
    const locationId = process.env.GHL_LOCATION_ID;
    return ghlFetch("/contacts/", {
      method: "POST",
      body: JSON.stringify({ locationId, ...data }),
    });
  },

  async getContact(contactId: string) {
    return ghlFetch(`/contacts/${contactId}`);
  },

  async searchContacts(query: string) {
    const locationId = process.env.GHL_LOCATION_ID;
    return ghlFetch(
      `/contacts/search/duplicate?locationId=${locationId}&email=${encodeURIComponent(query)}`
    );
  },

  async createOpportunity(data: OpportunityPayload) {
    return ghlFetch("/opportunities/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async addContactTag(contactId: string, tags: string[]) {
    return ghlFetch(`/contacts/${contactId}/tags`, {
      method: "POST",
      body: JSON.stringify({ tags }),
    });
  },

  async getCalendarSlots(calendarId: string, startDate: string, endDate: string) {
    return ghlFetch(
      `/calendars/${calendarId}/free-slots?startDate=${startDate}&endDate=${endDate}`
    );
  },

  async bookAppointment(
    calendarId: string,
    data: { contactId: string; startTime: string; endTime: string; title?: string }
  ) {
    return ghlFetch("/calendars/events/appointments", {
      method: "POST",
      body: JSON.stringify({ calendarId, ...data }),
    });
  },
};
