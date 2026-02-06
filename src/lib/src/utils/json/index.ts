export interface JSONStringfyErrorModel {
  code: string;
  message: string;
  data?: any;
}

export class JSONStringfyError {
  error: JSONStringfyErrorModel;

  constructor(error: JSONStringfyErrorModel) {
    this.error = error;
  }
}

export function parseJSON(value: string | unknown): any | null {
  try {
    if (typeof value === "string") {
      return JSON.parse(value);
    } else {
      return null;
    }
  } catch {
    return null;
  }
}

export function stringfyJSON(value: unknown): any | null {
  try {
    return JSON.stringify(value);
  } catch {
    return "{}"
  }
}
