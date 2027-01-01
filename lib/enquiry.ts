import { siteConfig } from "@/lib/site";

async function sendTo(key: string, data: FormData) {
  const body = new FormData();
  data.forEach((value, name) => body.append(name, value));
  body.append("access_key", key);
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
    signal: AbortSignal.timeout(20000),
  });
  const result = (await response.json()) as { success?: boolean };
  if (!response.ok || !result.success) throw new Error("not sent");
}

/** Sends the enquiry to every inbox. Succeeds if at least one copy is accepted. */
export async function sendEnquiry(data: FormData) {
  const results = await Promise.allSettled(siteConfig.web3formsKeys.map((key) => sendTo(key, data)));
  if (!results.some((result) => result.status === "fulfilled")) throw new Error("not sent");
}
