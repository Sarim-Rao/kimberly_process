import Dialog from '@/components/ui/Dialog'
import Button from '@/components/ui/Button'
import { FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '@/auth'

interface LogoutConfirmationModalProps {
    isOpen: boolean
    onClose: () => void
}

const LogoutConfirmationModal = ({ isOpen, onClose }: LogoutConfirmationModalProps) => {
    const { signOut } = useAuth()

    const handleLogout = () => {
        signOut()
        onClose()
    }

    const handleCancel = () => {
        onClose()
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={() => {
                // Prevent closing by clicking outside or pressing ESC - only allow closing via buttons
            }}
            closable={false}
            shouldCloseOnOverlayClick={false}
            shouldCloseOnEsc={false}
            width={480}
            contentClassName="p-0"
            style={{
                content: {
                    top: '50%',
                    left: '50%',
                    right: 'auto',
                    bottom: 'auto',
                    marginRight: '-50%',
                    marginTop: '0',
                    transform: 'translate(-50%, -50%)',
                    position: 'fixed',
                },
            }}
        >
            <div className="flex flex-col items-center px-8 py-8">
                {/* Logout Icon */}
                <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{ backgroundColor: '#FFEBEB' }}
                >
                    <FaSignOutAlt className="text-2xl" style={{ color: '#DC2626' }} />
                </div>

                {/* Main Question */}
                <h3 className="text-xl font-bold mb-3" style={{ color: '#374151' }}>
                    Log out of your account?
                </h3>

                {/* Explanatory Text */}
                <p className="text-sm text-center mb-8" style={{ color: '#6B7280' }}>
                    You will be signed out of the KP Portal and will need to log in again to access your dashboard.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 w-full">
                    <Button
                        variant="solid"
                        size="lg"
                        block
                        onClick={handleLogout}
                        style={{ backgroundColor: '#2563EB' }}
                        className="!font-normal"
                    >
                        Log out
                    </Button>
                    <Button
                        variant="default"
                        size="lg"
                        block
                        onClick={handleCancel}
                        className="!font-normal bg-gray-100 hover:bg-gray-200 text-gray-700"
                    >
                        Cancel
                    </Button>
                </div>

                {/* Disclaimer */}
                <p className="text-xs mt-6" style={{ color: '#9CA3AF' }}>
                    Unsaved changes may be lost.
                </p>
            </div>
        </Dialog>
    )
}

export default LogoutConfirmationModal

