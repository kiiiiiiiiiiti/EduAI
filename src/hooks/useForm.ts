import { useForm as useReactHookForm, UseFormProps, FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCallback } from 'react'

interface UseFormConfig<T extends FieldValues> extends Omit<UseFormProps<T>, 'resolver'> {
  schema?: z.ZodSchema<T>
  defaultValues?: Partial<T>
  mode?: 'onBlur' | 'onChange' | 'onSubmit' | 'onTouched' | 'all'
}

export const useForm = <T extends FieldValues>({
  schema,
  defaultValues,
  mode = 'onBlur',
  ...config
}: UseFormConfig<T>): UseFormReturn<T> => {
  const resolver = schema ? zodResolver(schema) : undefined

  return useReactHookForm<T>({
    resolver,
    defaultValues,
    mode,
    ...config,
  })
}

// Utility hook for handling form submission with loading states
export const useFormSubmit = <T extends FieldValues>(
  form: UseFormReturn<T>,
  onSubmit: (data: T) => Promise<{ success: boolean; error?: string }>
) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)

  const handleSubmit = useCallback(
    async (data: T) => {
      try {
        setIsSubmitting(true)
        setSubmitError(null)
        
        const result = await onSubmit(data)
        
        if (!result.success) {
          setSubmitError(result.error || 'Submission failed')
        }
        
        return result
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred'
        setSubmitError(errorMessage)
        return { success: false, error: errorMessage }
      } finally {
        setIsSubmitting(false)
      }
    },
    [onSubmit]
  )

  const submit = form.handleSubmit(handleSubmit)

  return {
    submit,
    isSubmitting,
    submitError,
    clearSubmitError: () => setSubmitError(null),
  }
}

// Utility hook for field validation
export const useFieldValidation = <T extends FieldValues>(
  form: UseFormReturn<T>,
  fieldName: Path<T>
) => {
  const {
    formState: { errors },
    clearErrors,
    setError,
  } = form

  const error = errors[fieldName]
  const hasError = !!error
  const errorMessage = error?.message as string | undefined

  const clearFieldError = useCallback(() => {
    clearErrors(fieldName)
  }, [clearErrors, fieldName])

  const setFieldError = useCallback(
    (message: string) => {
      setError(fieldName, { type: 'manual', message })
    },
    [setError, fieldName]
  )

  return {
    error,
    hasError,
    errorMessage,
    clearFieldError,
    setFieldError,
  }
}

// Utility hook for form validation
export const useFormValidation = <T extends FieldValues>(form: UseFormReturn<T>) => {
  const {
    formState: { errors, isValid, isDirty },
    clearErrors,
    setError,
    trigger,
  } = form

  const hasErrors = Object.keys(errors).length > 0
  const errorCount = Object.keys(errors).length

  const clearAllErrors = useCallback(() => {
    clearErrors()
  }, [clearErrors])

  const validateField = useCallback(
    async (fieldName: Path<T>) => {
      return await trigger(fieldName)
    },
    [trigger]
  )

  const validateForm = useCallback(async () => {
    return await trigger()
  }, [trigger])

  const setFieldError = useCallback(
    (fieldName: Path<T>, message: string) => {
      setError(fieldName, { type: 'manual', message })
    },
    [setError]
  )

  return {
    errors,
    hasErrors,
    errorCount,
    isValid,
    isDirty,
    clearAllErrors,
    validateField,
    validateForm,
    setFieldError,
  }
}

// Utility hook for form reset
export const useFormReset = <T extends FieldValues>(form: UseFormReturn<T>) => {
  const { reset, formState } = form

  const resetForm = useCallback(
    (values?: Partial<T>) => {
      reset(values)
    },
    [reset]
  )

  const resetToDefaults = useCallback(() => {
    reset()
  }, [reset])

  return {
    resetForm,
    resetToDefaults,
    isDirty: formState.isDirty,
  }
}

// Utility hook for form state
export const useFormState = <T extends FieldValues>(form: UseFormReturn<T>) => {
  const { formState } = form

  return {
    isDirty: formState.isDirty,
    isSubmitting: formState.isSubmitting,
    isValid: formState.isValid,
    isValidating: formState.isValidating,
    isSubmitted: formState.isSubmitted,
    isSubmitting: formState.isSubmitting,
    submitCount: formState.submitCount,
  }
}

// Export React for the useState hook
import React from 'react'
