import "dotenv/config";

type CalEventType = {
  slug: string;
  title: string;
  length: number;
  hidden: boolean;
};

async function calRequest<T>(path: string, apiKey: string) {
  const response = await fetch(
    `https://api.cal.com/v1${path}?apiKey=${encodeURIComponent(apiKey)}`
  );

  if (!response.ok) {
    throw new Error(
      `Cal.com API ${path} failed: ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as T;
}

async function main() {
  const apiKey = process.env.CAL_COM_API_KEY?.trim();

  if (!apiKey) {
    console.error(
      "Missing CAL_COM_API_KEY in .env. Add it, then run: npm run cal:link"
    );
    process.exit(1);
  }

  const { user } = await calRequest<{ user: { username: string | null } }>(
    "/me",
    apiKey
  );
  const { event_types: eventTypes } = await calRequest<{
    event_types: CalEventType[];
  }>("/event-types", apiKey);

  if (!user.username) {
    console.error(
      "This Cal.com account has no username yet. Set one in Cal.com -> Settings -> Profile."
    );
    process.exit(1);
  }

  const bookable = eventTypes.filter((eventType) => !eventType.hidden);

  if (bookable.length === 0) {
    console.error(
      "No public event types found. Create one in Cal.com -> Event Types."
    );
    process.exit(1);
  }

  console.log(`Cal.com username: ${user.username}\n`);
  console.log("Available booking links:");

  for (const eventType of bookable) {
    console.log(
      `  ${eventType.title} (${eventType.length} min)  ->  https://cal.com/${user.username}/${eventType.slug}`
    );
  }

  const preferred =
    bookable.find((eventType) => eventType.slug.includes("consult")) ??
    bookable[0];

  console.log("\nPaste this line into .env:\n");
  console.log(
    `CAL_COM_BOOKING_URL="https://cal.com/${user.username}/${preferred.slug}"`
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
