"use client";

import { create, StoreApi, UseBoundStore } from "zustand";
import { useStore } from "zustand";
import { useShallow } from "zustand/react/shallow";
import type { FormStore } from "./type";


export type RegisteredForm = {
  store: UseBoundStore<StoreApi<FormStore>>;
};


export type GlobalFormState = {
  forms: Record<string, RegisteredForm>;
};


export type GlobalFormActions = {
  registerForm: (formRef: string, store: UseBoundStore<StoreApi<FormStore>>) => void;
  unregisterForm: (formRef: string) => void;
  getForm: (formRef: string) => RegisteredForm | undefined;
};

export type GlobalFormStore = GlobalFormState & GlobalFormActions;

export const useGlobalFormStore = create<GlobalFormStore>((set, get) => ({
  forms: {},

  registerForm: (formRef, store) => {
    set((state) => ({
      forms: {
        ...state.forms,
        [formRef]: { store },
      },
    }));
  },

  unregisterForm: (formRef) => {
    set((state) => {
      const { [formRef]: _, ...rest } = state.forms;
      return { forms: rest };
    });
  },

  getForm: (formRef) => {
    return get().forms[formRef];
  },
}));


export type FormState<T extends Record<string, any> = Record<string, any>> = {
  values: T;
  errors: Record<keyof T | string, string | undefined>;
  loading: boolean;
  setValue: (path: keyof T | string, value: any) => void;
  setError: (path: keyof T | string, error?: string) => void;
  reset: () => void;
  handleSubmit: () => Promise<void>;
};

const emptyFormStore: FormStore = {
  values: {},
  errors: {},
  initialData: {},
  loading: false,
  fieldRefs: {},
  _fieldOrderCounter: 0,
  scrollViewRef: null,
  setLoading: () => {},
  setValue: () => {},
  setValueWhere: () => {},
  setError: () => {},
  reset: () => {},
  handleSubmit: async () => {},
  setSubmitHandler: () => {},
  registerFieldRef: () => {},
  unregisterFieldRef: () => {},
  updateFieldPosition: () => {},
  scrollToFirstError: () => {},
  setScrollViewRef: () => {},
};

const createEmptyStore = () => create<FormStore>(() => emptyFormStore);
let fallbackStore: UseBoundStore<StoreApi<FormStore>> | null = null;

function getFallbackStore(): UseBoundStore<StoreApi<FormStore>> {
  if (!fallbackStore) {
    fallbackStore = createEmptyStore();
  }
  return fallbackStore;
}

export function useFormByRef<T = FormStore>(
  formRef: string,
  selector?: (state: FormStore) => T
): T | undefined {
  const registeredForm = useGlobalFormStore(
    useShallow((state) => state?.forms?.[formRef])
  );
  
  const store = registeredForm?.store ?? getFallbackStore();
  
  const result = useStore(store, selector ?? ((state) => state as unknown as T));

  return result;
}

export function useFormStoreByRef(
  formRef: string
): UseBoundStore<StoreApi<FormStore>> | undefined {
  const registeredForm = useGlobalFormStore((state) => state.forms[formRef]);
  return registeredForm?.store;
}


export function getFormByRef(
  formRef: string
): UseBoundStore<StoreApi<FormStore>> | undefined {
  const registeredForm = useGlobalFormStore.getState().forms[formRef];
  return registeredForm?.store;
}

export function useWatchFormField<T = any>(
  formRef: string,
  field: string
): T | undefined {
  const registeredForm = useGlobalFormStore((state) => state.forms[formRef]);
  
  const store = registeredForm?.store ?? getFallbackStore();
  
  const result = useStore(store, (state) => {
    const keys = field.split(".");
    let value: any = state.values;
    for (const key of keys) {
      value = value?.[key];
    }
    return value as T;
  });
  
  if (!registeredForm) {
    return undefined;
  }
  
  return result;
}

export function useWatchFormFields<T extends string[]>(
  formRef: string,
  fields: T
): Partial<Record<T[number], any>> {
  const registeredForm = useGlobalFormStore((state) => state.forms[formRef]);
  
  const store = registeredForm?.store ?? getFallbackStore();
  
  const result = useStore(
    store,
    useShallow((state) => {
      const result: Partial<Record<T[number], any>> = {};
      for (const field of fields) {
        const keys = field.split(".");
        let value: any = state.values;
        for (const key of keys) {
          value = value?.[key];
        }
        (result as any)[field] = value;
      }
      return result;
    })
  );
  
  if (!registeredForm) {
    return {} as Partial<Record<T[number], any>>;
  }
  
  return result;
}
