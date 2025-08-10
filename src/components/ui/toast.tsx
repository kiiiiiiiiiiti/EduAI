import React from 'react'
import { Toaster as SonnerToaster, toast as sonnerToast } from 'sonner'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'

// Toast types
export type ToastType = 'success' | 'error' | 'warning' | 'info'

// Toast options interface
export interface ToastOptions {
  duration?: number
  dismissible?: boolean
  action?: {
    label: string
    onClick: () => void
  }
  description?: string
  icon?: React.ReactNode
}

// Custom toast function with icons
export const toast = {
  success: (message: string, options?: ToastOptions) => {
    return sonnerToast.success(message, {
      duration: options?.duration || 4000,
      dismissible: options?.dismissible ?? true,
      action: options?.action,
      description: options?.description,
      icon: options?.icon || <CheckCircle className="h-4 w-4" />,
    })
  },

  error: (message: string, options?: ToastOptions) => {
    return sonnerToast.error(message, {
      duration: options?.duration || 6000,
      dismissible: options?.dismissible ?? true,
      action: options?.action,
      description: options?.description,
      icon: options?.icon || <XCircle className="h-4 w-4" />,
    })
  },

  warning: (message: string, options?: ToastOptions) => {
    return sonnerToast.warning(message, {
      duration: options?.duration || 5000,
      dismissible: options?.dismissible ?? true,
      action: options?.action,
      description: options?.description,
      icon: options?.icon || <AlertTriangle className="h-4 w-4" />,
    })
  },

  info: (message: string, options?: ToastOptions) => {
    return sonnerToast.info(message, {
      duration: options?.duration || 4000,
      dismissible: options?.dismissible ?? true,
      action: options?.action,
      description: options?.description,
      icon: options?.icon || <Info className="h-4 w-4" />,
    })
  },

  // Generic toast
  custom: (message: string, options?: ToastOptions & { type?: ToastType }) => {
    const type = options?.type || 'info'
    const iconMap = {
      success: <CheckCircle className="h-4 w-4" />,
      error: <XCircle className="h-4 w-4" />,
      warning: <AlertTriangle className="h-4 w-4" />,
      info: <Info className="h-4 w-4" />,
    }

    return sonnerToast[type](message, {
      duration: options?.duration || 4000,
      dismissible: options?.dismissible ?? true,
      action: options?.action,
      description: options?.description,
      icon: options?.icon || iconMap[type],
    })
  },

  // Promise toast
  promise: <T>(
    promise: Promise<T>,
    {
      loading,
      success,
      error,
    }: {
      loading: string
      success: string | ((data: T) => string)
      error: string | ((error: Error) => string)
    }
  ) => {
    return sonnerToast.promise(promise, {
      loading,
      success: (data) => (typeof success === 'function' ? success(data) : success),
      error: (error) => (typeof error === 'function' ? error(error) : error),
    })
  },

  // Dismiss all toasts
  dismiss: () => sonnerToast.dismiss(),

  // Dismiss specific toast
  dismissAll: () => sonnerToast.dismiss(),
}

// Custom Toaster component with theme support
interface ToasterProps {
  position?: 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center'
  richColors?: boolean
  closeButton?: boolean
  className?: string
}

export const Toaster: React.FC<ToasterProps> = ({
  position = 'top-right',
  richColors = true,
  closeButton = true,
  className,
}) => {
  return (
    <SonnerToaster
      position={position}
      richColors={richColors}
      closeButton={closeButton}
      className={cn('toaster group', className)}
      toastOptions={{
        classNames: {
          toast: cn(
            'group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg',
            'group-[.toaster]:rounded-lg group-[.toaster]:p-4 group-[.toaster]:gap-2'
          ),
          description: 'group-[.toast]:text-muted-foreground',
          actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
          cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
          closeButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
        },
      }}
    />
  )
}

// Toast hook for easy access
export const useToast = () => {
  return {
    toast,
    dismiss: toast.dismiss,
    dismissAll: toast.dismissAll,
  }
}

// Toast context for global access
interface ToastContextType {
  toast: typeof toast
  dismiss: () => void
  dismissAll: () => void
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined)

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const toastValue = useToast()

  return (
    <ToastContext.Provider value={toastValue}>
      {children}
      <Toaster />
    </ToastContext.Provider>
  )
}

export const useToastContext = () => {
  const context = React.useContext(ToastContext)
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider')
  }
  return context
}

// Toast message components
interface ToastMessageProps {
  type: ToastType
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  onDismiss?: () => void
  className?: string
}

export const ToastMessage: React.FC<ToastMessageProps> = ({
  type,
  title,
  description,
  action,
  onDismiss,
  className,
}) => {
  const iconMap = {
    success: <CheckCircle className="h-4 w-4 text-green-500" />,
    error: <XCircle className="h-4 w-4 text-red-500" />,
    warning: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
    info: <Info className="h-4 w-4 text-blue-500" />,
  }

  return (
    <div className={cn('flex items-start gap-3 p-4', className)}>
      {iconMap[type]}
      <div className="flex-1">
        <h4 className="font-medium">{title}</h4>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
        {action && (
          <button
            onClick={action.onClick}
            className="text-sm text-primary hover:underline mt-2"
          >
            {action.label}
          </button>
        )}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

// Export default
export default Toaster
