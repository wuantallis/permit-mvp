const sensitiveKeys = ["email", "address", "name", "phone", "token"];

export const maskSensitive = (payload: unknown): unknown => {
  if (Array.isArray(payload)) {
    return payload.map(maskSensitive);
  }
  if (payload && typeof payload === "object") {
    const record: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(payload)) {
      if (sensitiveKeys.some((sensitive) => key.toLowerCase().includes(sensitive))) {
        record[key] = "***";
      } else {
        record[key] = maskSensitive(value);
      }
    }
    return record;
  }
  return payload;
};

export const maskedLog = (message: string, context?: unknown) => {
  const masked = context ? maskSensitive(context) : undefined;
  if (masked) {
    console.log(message, masked);
  } else {
    console.log(message);
  }
};
