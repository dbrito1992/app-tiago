"use client";

import { create } from "zustand";

import { setDeep } from "../../utils";
import type { Validator } from "./schema-validator";

import type { FormStore, FormStoreProps } from "./type";
import {
  BadRequestError,
  UnauthorizedError,
} from "../../../../utils/http/errors";
import { toast } from "../../../../components/toast";

export function createFormStore(props?: Partial<FormStoreProps>) {
  return create<FormStore>((set, get) => {
    let submitHandler: {
      validator?: Validator;
      onSubmit?: (formData: any, formStore?: FormStore) => Promise<any>;
      cleanFieldsOnSubmit?: boolean;
    } = {};

    const setValue = (path: string, value: any) => {
      set((s) => ({
        values: setDeep(s.values, path, value),
      }));
    };

    const setValueWhere: FormStore["setValueWhere"] = (operator) => {
      set((s) => {
        if (!operator || !operator.where || !operator.set) {
          return { values: s.values };
        }

        let values: any = { ...s.values };
        const { where, set: patch } = operator;

        const collections = Object.keys(where);
        if (collections.length === 0) {
          throw new Error(
            "setValueWhere: 'where' must specify at least one collection"
          );
        }

        for (const collection of collections) {
          const cond = (where as any)[collection];
          if (!cond || typeof cond.id === "undefined") {
            continue;
          }

          const list = values[collection];
          if (!Array.isArray(list)) {
            throw new Error(
              `setValueWhere: values.${collection} is not an array (got ${typeof list})`
            );
          }

          let found = false;

          const newList = list.map((item: any) => {
            if (item?.id === cond.id) {
              found = true;
              return { ...item, ...patch };
            }
            return item;
          });

          if (!found) {
            throw new Error(
              `setValueWhere: cannot find item in '${collection}' where id = ${cond.id}`
            );
          }

          values = {
            ...values,
            [collection]: newList,
          };
        }

        return { values };
      });
    };

    const registerFieldRef: FormStore["registerFieldRef"] = (name, ref, order) => {
      set((s) => {
        // Se o campo já está registrado, mantém a ordem existente
        const existingRef = s.fieldRefs[name];
        if (existingRef) {
          return {
            fieldRefs: {
              ...s.fieldRefs,
              [name]: { ...existingRef, ref },
            },
          };
        }
        
        // Registra o novo campo
        return {
          fieldRefs: {
            ...s.fieldRefs,
            [name]: { ref, order },
          },
        };
      });
    };

    const unregisterFieldRef: FormStore["unregisterFieldRef"] = (name) => {
      set((s) => {
        const newFieldRefs = { ...s.fieldRefs };
        delete newFieldRefs[name];
        return { fieldRefs: newFieldRefs };
      });
    };

    const updateFieldPosition: FormStore["updateFieldPosition"] = (name, y) => {
      set((s) => {
        const fieldRef = s.fieldRefs[name];
        if (!fieldRef) return s;
        
        return {
          fieldRefs: {
            ...s.fieldRefs,
            [name]: { ...fieldRef, yPosition: y },
          },
        };
      });
    };

    const setScrollViewRef: FormStore["setScrollViewRef"] = (ref) => {
      set({ scrollViewRef: ref });
    };

    const scrollToFirstError: FormStore["scrollToFirstError"] = () => {
      const state = get();
      const { errors, fieldRefs, scrollViewRef } = state;
      
      // Pega os campos com erro
      const errorFields = Object.keys(errors).filter((key) => !!errors[key]);
      
      if (errorFields.length === 0) return;

      // Ordena os campos com erro pela ordem de registro (posição na tela)
      const sortedErrorFields = errorFields
        .filter((field) => fieldRefs[field])
        .sort((a, b) => {
          const orderA = fieldRefs[a]?.order ?? Infinity;
          const orderB = fieldRefs[b]?.order ?? Infinity;
          return orderA - orderB;
        });

      if (sortedErrorFields.length === 0) return;

      const firstErrorField = sortedErrorFields[0];
      const fieldRef = fieldRefs[firstErrorField];

      if (!scrollViewRef?.current) return;

      const scrollView = scrollViewRef.current;

      // Se temos a posição Y armazenada, usar diretamente
      if (fieldRef?.yPosition !== undefined) {
        scrollView.scrollTo({
          y: Math.max(0, fieldRef.yPosition - 20),
          animated: true,
        });
        return;
      }

      // Fallback: tentar usar measure se não temos a posição armazenada
      if (fieldRef?.ref?.current) {
        const fieldComponent = fieldRef.ref.current;
        
        if (typeof fieldComponent.measure === 'function') {
          setTimeout(() => {
            const currentState = get();
            const currentFieldRef = currentState.fieldRefs[firstErrorField];
            const currentScrollViewRef = currentState.scrollViewRef;

            if (!currentFieldRef?.ref?.current || !currentScrollViewRef?.current) {
              return;
            }

            const currentFieldComponent = currentFieldRef.ref.current;
            const currentScrollView = currentScrollViewRef.current;

            try {
              currentFieldComponent.measure(
                (_fx: number, _fy: number, _width: number, _height: number, _px: number, py: number) => {
                  if (py !== undefined && currentScrollView?.scrollTo) {
                    currentScrollView.scrollTo({
                      y: Math.max(0, py - 100),
                      animated: true,
                    });
                  }
                }
              );
            } catch (error) {
              console.warn('Error measuring field:', error);
            }
          }, 100);
        }
      }
    };

    const handleSubmit: FormStore["handleSubmit"] = async () => {
      try {
        const state = get();

        console.log("[SUBMIT]: start", state, submitHandler)

        if (submitHandler.validator) {
          const errors = await submitHandler.validator.validateAll(
            state.values
          );
          set({ errors });
          
          if (Object.keys(errors).length) {
            setTimeout(() => {
              get().scrollToFirstError();
            }, 100);
            return;
          }
        }

        set({ loading: true });

        try {
          await submitHandler.onSubmit?.(state.values, state);

          if (submitHandler.cleanFieldsOnSubmit) {
            get().reset();
          }
        }finally {
          set({ loading: false });
        }
      } catch (error) {
        console.log("[FORM]:", error)
        if (error instanceof BadRequestError) {
          toast.error(error.error.message);
        }

        if (error instanceof UnauthorizedError) {
          toast.error(error.error.message);
        }
      }finally {
        set({ loading: false });
      }
    };

    const setSubmitHandler: FormStore["setSubmitHandler"] = (handler) => {
      submitHandler = handler;
    };

    const submitHandlerFn = handleSubmit;

    return {
      loading: false,
      errors: {},
      values: props?.values || {},
      initialData: props?.initialData || {},
      fieldRefs: {},
      _fieldOrderCounter: 0,
      scrollViewRef: null,
      setError: () => {},
      setValue,
      setValueWhere,
      reset: () => {
        set({ values: {}, errors: {} });
      },
      handleSubmit: async () => {
        await toast.promise(submitHandlerFn(), {
          loading: "Enviando...",
        });
      },
      setLoading: (v) => set({ loading: v }),
      setSubmitHandler,
      registerFieldRef,
      unregisterFieldRef,
      updateFieldPosition,
      scrollToFirstError,
      setScrollViewRef,
    };
  });
}
