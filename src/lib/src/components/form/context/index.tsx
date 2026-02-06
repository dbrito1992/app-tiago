import React, {
  useRef,
  useMemo,
  useEffect,
  useContext,
  createContext,
} from "react";
import { ScrollView, View } from "react-native";

import { useShallow } from "zustand/react/shallow";
import { create, StoreApi, UseBoundStore } from "zustand";

import { getDeep } from "../utils";
import type { FormProps } from "./types";
import { createFormStore, createValidator, type FormStore } from "./store";
import { useGlobalFormStore } from "./store/global-store";

export {
  useGlobalFormStore,
  useFormByRef,
  useFormStoreByRef,
  getFormByRef,
  useWatchFormField,
  useWatchFormFields,
  type GlobalFormStore,
  type RegisteredForm,
  type FormState,
} from "./store/global-store";

const FormContext = createContext<UseBoundStore<StoreApi<FormStore>> | null>(
  null,
);

export function Form(props: FormProps) {
  const scrollViewRef = useRef<ScrollView>(null);

  const storeRef = useRef<UseBoundStore<StoreApi<FormStore>>>(null);
  const previousInitialDataRef = useRef<Record<string, any>>(
    props.initialData || {},
  );

  const registerForm = useGlobalFormStore((s) => s.registerForm);
  const unregisterForm = useGlobalFormStore((s) => s.unregisterForm);

  const validator = useMemo(() => {
    return props.schema ? createValidator(props.schema) : null;
  }, [props.schema]);

  if (!storeRef.current) {
    storeRef.current = createFormStore({
      initialData: props.initialData,
      values: props.initialData,
    });
  }

  useEffect(() => {
    if (props.formRef && storeRef.current) {
      registerForm(props.formRef, storeRef.current);
    }

    return () => {
      if (props.formRef) {
        unregisterForm(props.formRef);
      }
    };
  }, [props.formRef, registerForm, unregisterForm]);

  useEffect(() => {
    if (props.scrollOnError && scrollViewRef.current && storeRef.current) {
      storeRef.current
        .getState()
        .setScrollViewRef(scrollViewRef as React.RefObject<ScrollView>);
    }

    return () => {
      if (storeRef.current) {
        storeRef.current.getState().setScrollViewRef(null);
      }
    };
  }, [scrollViewRef]);

  useEffect(() => {
    if (!props.initialData || !storeRef.current) return;

    const previousData = previousInitialDataRef.current;
    const currentData = props.initialData;
    const currentValues = storeRef.current.getState().values;

    const changedFields: Record<string, any> = {};

    Object.keys(currentData).forEach((key) => {
      if (currentData[key] !== previousData[key]) {
        changedFields[key] = currentData[key];
      }
    });

    if (Object.keys(changedFields).length > 0) {
      storeRef.current.setState({
        values: { ...currentValues, ...changedFields },
        initialData: currentData,
      });
    }

    previousInitialDataRef.current = currentData;
  }, []);

  useEffect(() => {
    if (storeRef.current) {
      storeRef.current.getState().setSubmitHandler({
        validator: validator || undefined,
        onSubmit: props.onSubmit,
        cleanFieldsOnSubmit: props.cleanFieldsOnSubmit,
      });
    }
  }, [props.onSubmit, props.cleanFieldsOnSubmit, validator]);

  return (
    <FormContext.Provider value={storeRef.current}>
      {props.scrollOnError ? (
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 40,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ flex: 1, width: "100%" }}>{props.children}</View>
        </ScrollView>
      ) : (
        <View>{props.children}</View>
      )}
    </FormContext.Provider>
  );
}

export function useFormStore<T>(selector: (s: FormStore) => T): T {
  const store = useContext(FormContext);
  if (!store) throw new Error("useFormStore deve ser usado dentro de <Form>");
  return (store as any)(selector);
}

export function useFormApi(): UseBoundStore<StoreApi<FormStore>> {
  const store = useContext(FormContext);
  return store as UseBoundStore<StoreApi<FormStore>>;
}

export function useSafeFormApi(): UseBoundStore<StoreApi<FormStore>> {
  const ctx = useContext(FormContext);

  const localStoreRef = useRef<UseBoundStore<StoreApi<FormStore>>>(null);
  if (!ctx) {
    if (!localStoreRef.current) {
      localStoreRef.current = create<FormStore>((set, get) => {
        return {
          values: {},
          errors: {},
          initialData: {},
          loading: false,
          fieldRefs: {},
          _fieldOrderCounter: 0,
          scrollViewRef: null,
          setLoading: (v) => set({ loading: v }),
          setValue: (k, v) => set((s) => ({ values: { ...s.values, [k]: v } })),
          setError: (l, v) => set((s) => ({ errors: { ...s.errors, [l]: v } })),
          reset: () => set({ values: {}, errors: {} }),
          setValueWhere: () => {},
          handleSubmit: async () => {},
          setSubmitHandler: () => {},
          registerFieldRef: (name, ref, order) => {
            set((s) => {
              const existingRef = s.fieldRefs[name];
              if (existingRef) {
                return {
                  fieldRefs: {
                    ...s.fieldRefs,
                    [name]: { ...existingRef, ref },
                  },
                };
              }
              return {
                fieldRefs: {
                  ...s.fieldRefs,
                  [name]: { ref, order },
                },
              };
            });
          },
          unregisterFieldRef: () => {},
          updateFieldPosition: () => {},
          scrollToFirstError: () => {},
          setScrollViewRef: () => {},
        };
      });
    }
    return localStoreRef.current;
  }

  return ctx;
}

type FormContextReturn = {
  submit: () => Promise<void>;
  reset: () => void;
  getValues: () => Record<string, any>;
  getValue: (key: string) => any;
  setValue: (key: string, value: any) => void;
  setError: (key: string, message: string) => void;
  isLoading: boolean;
};

export function useFormContext(): FormContextReturn {
  const store = useContext(FormContext);
  if (!store) return {} as FormContextReturn;

  const isLoading = store((state) => state.loading);

  const actions = useMemo(
    () => ({
      submit: () => store.getState().handleSubmit(),
      reset: () => store.getState().reset(),
      getValues: () => store.getState().values,
      getValue: (key: string) => getDeep(store.getState().values, key),
      setValue: (key: string, value: any) =>
        store.getState().setValue(key, value),
      setError: (key: string, message: string) =>
        store.getState().setError(key, message),
    }),
    [store],
  );

  return {
    ...actions,
    isLoading,
  };
}

export function useWatch<T extends string>(field: T): any;
export function useWatch<T extends string[]>(
  fields: T,
): { [K in T[number]]: any };
export function useWatch<T extends string | string[]>(fields: T) {
  const store = useContext(FormContext);

  if (!store) {
    throw new Error("useWatch deve ser usado dentro de <Form>");
  }

  if (typeof fields === "string") {
    return store((state) => getDeep(state.values, fields));
  }

  return store(
    useShallow((state) => {
      const result: Record<string, any> = {};
      for (const field of fields) {
        result[field] = getDeep(state.values, field);
      }
      return result;
    }),
  );
}

export function useWatchError(field: string): string | undefined {
  const store = useContext(FormContext);

  if (!store) {
    throw new Error("useWatchError deve ser usado dentro de <Form>");
  }

  return store((state) => getDeep(state.errors, field));
}

export function useWatchErrors<T extends string[]>(
  fields: T,
): Record<string, string | undefined> {
  const store = useContext(FormContext);

  if (!store) {
    throw new Error("useWatchErrors deve ser usado dentro de <Form>");
  }

  return store(
    useShallow((state) => {
      const result: Record<string, string | undefined> = {};
      for (const field of fields) {
        result[field] = getDeep(state.errors, field);
      }
      return result;
    }),
  );
}
