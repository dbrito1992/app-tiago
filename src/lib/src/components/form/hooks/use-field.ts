"use client";

import { useCallback } from "react";

import { useStore } from "zustand";

import { getDeep } from "../utils";
import { useFormApi, useSafeFormApi } from "../context";

export function useFieldValue(name: string) {
  const form = useSafeFormApi();
  
  return useStore(form, (s) => getDeep(s.values, name));
}

export function useFieldError(name: string) {
  const form = useSafeFormApi();
  return useStore(form, (s) => getDeep(s.errors, name) ?? null);
}

export function useFieldSetter(name: string) {
  const form = useSafeFormApi();
  const setValue = useStore(form, (s) => s.setValue);
  return useCallback((v: any) => setValue(name, v), [setValue, name]);
}

export function useFieldErrorSetter(name: string) {
  const form = useFormApi();
 
  return (message: string) => form.getState().setError(name, message)
}


export function useField(
  name: string,
  observe: Array<"value" | "error" | "validationStatus" | "touched"> = ["value", "error"],
  initialField?: {
    value: any;
  }
) {
  const value = initialField?.value || (observe.includes("value") ? useFieldValue(name) : undefined);
  const error = observe.includes("error") ? useFieldError(name) : undefined;
  const setValue = useFieldSetter(name);
  const setError = useFieldErrorSetter(name);

  return { value, error,  setError, setValue };
}
