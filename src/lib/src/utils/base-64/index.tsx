import { Buffer } from 'buffer'; 
import { stringfyJSON } from "../json";

function fromBase64ToString(value: string | string[] | undefined): { [key: string]: any } {
  if (!value || typeof value !== 'string') {
    return {};
  }

  try {
    const decodedString = Buffer.from(value, 'base64').toString('utf-8');
    return JSON.parse(decodedString);
  } catch (error) {
    console.error('Invalid base64 or JSON:', error);
    return {};
  }
}

function toBase64(value: unknown): string {
  try {
    const objJsonStr = stringfyJSON(value);
    const base64 = Buffer.from(objJsonStr, 'utf-8').toString('base64');

    if (base64 === 'e30=') { 
      return '';
    }

    return base64;
  } catch {
    return '';
  }
}

export { fromBase64ToString, toBase64 };