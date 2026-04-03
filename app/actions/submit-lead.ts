"use server";

export type LeadSubmitState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitLead(
  _prevState: LeadSubmitState,
  formData: FormData,
): Promise<LeadSubmitState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const systemOfInterest = String(
    formData.get("systemOfInterest") ?? "",
  ).trim();

  if (!name || !email) {
    return { status: "error", message: "Please enter your name and email." };
  }

  const webhookUrl = process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      status: "error",
      message:
        "Webhook URL is not configured. Set NEXT_PUBLIC_MAKE_WEBHOOK_URL and try again.",
    };
  }

  const payload = {
    name,
    email,
    systemOfInterest,
    submittedAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return {
        status: "error",
        message: `Request failed (${res.status}). Please try again.`,
      };
    }

    return {
      status: "success",
      message: "Thanks — your demo request was received.",
    };
  } catch {
    return {
      status: "error",
      message:
        "Could not submit your request right now. Please try again shortly.",
    };
  }
}

