import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'

type ToastType = 'success' | 'error' | 'danger'

interface ShowToastOptions {
    message: string
    title?: string
    type?: ToastType
}

/**
 * Shows a toast notification with black background and white text
 * @param options - Toast options containing message, optional title, and type
 */
export const showToast = (options: ShowToastOptions) => {
    const { message, title, type = 'success' } = options

    const notificationType = type === 'error' ? 'danger' : type

    toast.push(
        <Notification
            title={title || (type === 'success' ? 'Success' : 'Error')}
            type={notificationType}
            style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
            className="[&_.notification-title]:!text-white [&_.notification-description]:!text-white"
        >
            {message}
        </Notification>,
        {
            placement: 'top-end',
        },
    )
}

/**
 * Convenience function to show a success toast
 * @param message - Success message to display
 * @param title - Optional title (defaults to "Success")
 */
export const showSuccessToast = (message: string, title?: string) => {
    showToast({ message, title, type: 'success' })
}

/**
 * Convenience function to show an error toast
 * @param message - Error message to display
 * @param title - Optional title (defaults to "Error")
 */
export const showErrorToast = (message: string, title?: string) => {
    showToast({ message, title, type: 'error' })
}

