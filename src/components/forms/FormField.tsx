import React from 'react'
import { useFormContext, Controller, FieldValues, Path } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import { AlertCircle } from 'lucide-react'

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>
  label?: string
  type?: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'number' | 'tel' | 'url'
  placeholder?: string
  required?: boolean
  disabled?: boolean
  options?: { value: string; label: string }[]
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
  }
  className?: string
  helpText?: string
  error?: string
}

export const FormField = <T extends FieldValues>({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
  disabled = false,
  options = [],
  validation,
  className,
  helpText,
  error,
}: FormFieldProps<T>) => {
  const { control, formState: { errors } } = useFormContext<T>()
  const fieldError = errors[name]?.message as string || error

  const renderField = (field: any) => {
    const commonProps = {
      ...field,
      placeholder,
      disabled,
      className: cn(
        'w-full',
        fieldError && 'border-destructive focus-visible:ring-destructive',
        className
      ),
    }

    switch (type) {
      case 'textarea':
        return <Textarea {...commonProps} />

      case 'select':
        return (
          <Select onValueChange={field.onChange} value={field.value}>
            <SelectTrigger {...commonProps}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
            {label && (
              <Label htmlFor={name} className="text-sm font-normal">
                {label}
              </Label>
            )}
          </div>
        )

      case 'radio':
        return (
          <RadioGroup onValueChange={field.onChange} value={field.value}>
            {options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={`${name}-${option.value}`} />
                <Label htmlFor={`${name}-${option.value}`} className="text-sm font-normal">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )

      default:
        return <Input {...commonProps} type={type} />
    }
  }

  return (
    <div className="space-y-2">
      {label && type !== 'checkbox' && (
        <Label htmlFor={name} className="text-sm font-medium">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => renderField(field)}
      />

      {fieldError && (
        <div className="flex items-center space-x-1 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          <span>{fieldError}</span>
        </div>
      )}

      {helpText && !fieldError && (
        <p className="text-sm text-muted-foreground">{helpText}</p>
      )}
    </div>
  )
}

// Convenience components for specific field types
export const TextField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="text" />
)

export const EmailField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="email" />
)

export const PasswordField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="password" />
)

export const TextareaField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="textarea" />
)

export const SelectField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="select" />
)

export const CheckboxField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="checkbox" />
)

export const RadioField = <T extends FieldValues>(props: Omit<FormFieldProps<T>, 'type'>) => (
  <FormField<T> {...props} type="radio" />
)

export default FormField
