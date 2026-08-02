import "dotenv/config";

type CalMeResponse = {
  data?: {
    username?: string | null;
  };
  username?: string | null;
};

type CalEventType = {
  id: number;
  slug: string;
  title: string;
  lengthInMinutes?: number;
  length?: number;
  hidden?: boolean;
};

type CalEventTypesResponse = {
  data?:
    | CalEventType[]
    | {
        eventTypeGroups?: Array<{
          eventTypes?: CalEventType[];
        }>;
        eventTypes?: CalEventType[];
      };
  event_types?: CalEventType[];
};

async function calV2<T>(path: string, apiKey: string, apiVersion = "2024-08-13") {
  const response = await fetch(`https://api.cal.com/v2${path}`, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "cal-api-version": apiVersion,
    },
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Cal.com API ${path} failed: ${response.status} ${response.statusText}${
        body ? `\n${body.slice(0, 300)}` : ""
      }`
    );
  }

  return (await response.json()) as T;
}

function flattenEventTypes(payload: CalEventTypesResponse): CalEventType[] {
  if (payload.event_types?.length) {
    return payload.event_types;
  }

  if (Array.isArray(payload.data)) {
    return payload.data;
  }

  const groups = payload.data?.eventTypeGroups ?? [];
  const fromGroups = groups.flatMap((group) => group.eventTypes ?? []);
  if (fromGroups.length) {
    return fromGroups;
  }

  return payload.data?.eventTypes ?? [];
}

async function main() {
  const apiKey = process.env.CAL_COM_API_KEY?.trim();

  if (!apiKey) {
    console.error(
      "Missing CAL_COM_API_KEY in .env. Add it, then run: npm run cal:link"
    );
    process.exit(1);
  }

  const me = await calV2<CalMeResponse>("/me", apiKey);
  const username = me.data?.username ?? me.username;

  if (!username) {
    console.error(
      "This Cal.com account has no username yet. Set one in Cal.com → Settings → Profile."
    );
    process.exit(1);
  }

  const eventPayload = await calV2<CalEventTypesResponse>(
    `/event-types?username=${encodeURIComponent(username)}`,
    apiKey,
    // Event-types controller only accepts this version header
    "2024-06-14"
  );
  const eventTypes = flattenEventTypes(eventPayload).filter(
    (eventType) => !eventType.hidden
  );

  if (eventTypes.length === 0) {
    console.error(
      "No public event types found. Create one in Cal.com → Event Types, then make sure it is not hidden."
    );
    process.exit(1);
  }

  console.log(`Cal.com username: ${username}\n`);
  console.log("Available booking links:");

  for (const eventType of eventTypes) {
    const minutes = eventType.lengthInMinutes ?? eventType.length ?? "?";
    console.log(
      `  ${eventType.title} (${minutes} min)  ->  https://cal.com/${username}/${eventType.slug}`
    );
  }

  const preferred =
    eventTypes.find((eventType) => /consult|15min|15-min/i.test(eventType.slug)) ??
    eventTypes[0];

  console.log("\nPaste this line into .env:\n");
  console.log(
    `CAL_COM_BOOKING_URL="https://cal.com/${username}/${preferred.slug}"`
  );
  console.log("\nThen restart `npm run dev` so the embed picks it up.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
