const env = import.meta.env;
const DEFAULT_REQUEST_TIMEOUT_MS = Number.parseInt(env.VITE_REQUEST_TIMEOUT_MS || "10000", 10);

function getRequestTimeoutMs() {
  return Number.isFinite(DEFAULT_REQUEST_TIMEOUT_MS) && DEFAULT_REQUEST_TIMEOUT_MS > 0
    ? DEFAULT_REQUEST_TIMEOUT_MS
    : 10000;
}

async function postJson(url, body) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), getRequestTimeoutMs());

  let response;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } catch (error) {
    window.clearTimeout(timeoutId);

    if (error?.name === "AbortError") {
      return {
        success: false,
        message: "The request timed out. Please try again."
      };
    }

    return {
      success: false,
      message: error?.message || "The request could not be completed right now."
    };
  }

  window.clearTimeout(timeoutId);

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    return {
      success: false,
      message: data?.message || `Request failed with status ${response.status}.`
    };
  }

  return {
    success: true,
    ...data
  };
}

export async function submitContactForm(payload) {
  const submittedAt = Number.parseInt(payload.formStartedAt, 10);
  const trimmedPayload = {
    name: payload.name?.trim(),
    email: payload.email?.trim(),
    message: payload.message?.trim()
  };

  if (!trimmedPayload.name || !trimmedPayload.email || !trimmedPayload.message) {
    return {
      success: false,
      message: "Please complete all required contact fields."
    };
  }

  // Quietly absorb obvious bot submissions so the UI remains stable for real users.
  if (payload.company?.trim()) {
    return {
      success: true,
      message: "Thanks. Your message has been sent."
    };
  }

  if (Number.isFinite(submittedAt) && Date.now() - submittedAt < 1500) {
    return {
      success: true,
      message: "Thanks. Your message has been sent."
    };
  }

  if (!env.VITE_CONTACT_FORM_ENDPOINT) {
    return {
      success: false,
      message:
        "Contact delivery is not connected in this environment yet. Please email info@akpharmausa.com directly."
    };
  }

  return postJson(env.VITE_CONTACT_FORM_ENDPOINT, trimmedPayload);
}

export async function createCheckoutSession(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      success: false,
      message: "Your recovery protocol selection is empty."
    };
  }

  if (env.VITE_CHECKOUT_URL) {
    return {
      success: true,
      checkoutUrl: env.VITE_CHECKOUT_URL
    };
  }

  if (!env.VITE_CHECKOUT_ENDPOINT) {
    return {
      success: false,
      message:
        "Checkout is not connected in this environment yet. Please contact the team to complete your order."
    };
  }

  const result = await postJson(env.VITE_CHECKOUT_ENDPOINT, {
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity || 1,
      price: item.price,
      currency: item.currency
    }))
  });

  if (!result.success || !result.checkoutUrl) {
    return {
      success: false,
      message: result.message || "Checkout could not be initialized."
    };
  }

  return result;
}
