export function normalizeIndianPhone(value: string): string {
  return value.replace(/\D/g, "").slice(0, 10);
}

export function validateIndianPhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length !== 10) {
    return "Please enter a valid 10-digit mobile number.";
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return "Mobile number must start with 6, 7, 8, or 9.";
  }
  return null;
}

export interface WebsiteEnquiryPayload {
  fullName: string;
  phoneNumber: string;
  email?: string;
  program: string;
  city?: string;
  message?: string;
}

export async function submitWebsiteEnquiry(
  data: WebsiteEnquiryPayload
): Promise<{ success: boolean; message: string }> {
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : null;

  const payload = {
    fullName: data.fullName.trim(),
    email: (data.email ?? "").trim(),
    phoneNumber: normalizeIndianPhone(data.phoneNumber),
    city: (data.city ?? "").trim(),
    program: data.program.trim(),
    message: (data.message ?? "").trim(),
    landingPageUrl: typeof window !== "undefined" ? window.location.href : "",
    referringUrl: typeof document !== "undefined" ? document.referrer : "",
    utmSource: params?.get("utm_source") ?? null,
    utmMedium: params?.get("utm_medium") ?? null,
    utmCampaign: params?.get("utm_campaign") ?? null,
  };

  const endpoint =
    process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "/api/enquiry";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await res.json().catch(() => ({}));
    if (!res.ok || result.success === false) {
      return {
        success: false,
        message:
          result.message || "Unable to submit enquiry. Please try again.",
      };
    }

    return {
      success: true,
      message: result.message || "Lead submitted successfully.",
    };
  } catch {
    return {
      success: false,
      message: "Network error while submitting enquiry. Please try again.",
    };
  }
}
