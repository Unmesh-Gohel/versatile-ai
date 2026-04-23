/**
 * GoHighLevel API v2 Client
 *
 * Environment variables required:
 *   GHL_ACCESS_TOKEN  — OAuth access token for your GHL account
 *   GHL_LOCATION_ID   — the GHL location/sub-account ID
 *
 * Optional (enables automatic token refresh when the access token expires):
 *   GHL_REFRESH_TOKEN — OAuth refresh token
 *   GHL_CLIENT_ID     — OAuth app client ID
 *   GHL_CLIENT_SECRET — OAuth app client secret
 */

const GHL_BASE_URL = "https://services.leadconnectorhq.com";

type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName?: string;
  tags?: string[];
  source?: string;
};

type OpportunityPayload = {
  pipelineId: string;
  stageId: string;
  contactId: string;
  name: string;
  monetaryValue?: number;
  source?: string;
};

function getAccessToken(): string {
  // Support both names; GHL_ACCESS_TOKEN takes precedence
  const token = process.env.GHL_ACCESS_TOKEN ?? process.env.GHL_API_KEY;
  if (!token) {
    throw new Error(
      "GoHighLevel is not configured. Set GHL_ACCESS_TOKEN and GHL_LOCATION_ID."
    );
  }
  return token;
}

async function refreshAccessToken(): Promise<string> {
  const { GHL_CLIENT_ID, GHL_CLIENT_SECRET, GHL_REFRESH_TOKEN } = process.env;
  if (!GHL_CLIENT_ID || !GHL_CLIENT_SECRET || !GHL_REFRESH_TOKEN) {
    throw new Error(
      "GHL token expired and refresh credentials are not configured. " +
        "Set GHL_CLIENT_ID, GHL_CLIENT_SECRET, and GHL_REFRESH_TOKEN."
    );
  }

  const res = await fetch(`${GHL_BASE_URL}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: GHL_CLIENT_ID,
      client_secret: GHL_CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: GHL_REFRESH_TOKEN,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`GHL token refresh failed (${res.status}): ${err}`);
  }

  const data = await res.json();
  // Write the new token back so subsequent calls in this process use it
  process.env.GHL_ACCESS_TOKEN = data.access_token;
  if (data.refresh_token) {
    process.env.GHL_REFRESH_TOKEN = data.refresh_token;
  }
  return data.access_token;
}

async function ghlFetch(path: string, options: RequestInit = {}, retry = true): Promise<unknown> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!locationId) {
    throw new Error("GHL_LOCATION_ID is not set.");
  }

  const token = getAccessToken();

  const res = await fetch(`${GHL_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Version: "2021-07-28",
      ...options.headers,
    },
  });

  // Auto-refresh on 401 if refresh credentials are available
  if (res.status === 401 && retry && process.env.GHL_REFRESH_TOKEN) {
    await refreshAccessToken();
    return ghlFetch(path, options, false);
  }

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`GHL API error (${res.status}): ${error}`);
  }

  return res.json();
}

export const ghlClient = {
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

  async addNote(contactId: string, body: string) {
    return ghlFetch(`/contacts/${contactId}/notes`, {
      method: "POST",
      body: JSON.stringify({ body }),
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
