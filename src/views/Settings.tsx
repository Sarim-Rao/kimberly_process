import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'
import { HiGlobeAlt, HiExternalLink } from 'react-icons/hi'
import { FaGem } from 'react-icons/fa'
import { MdMenuBook } from 'react-icons/md'
import { showSuccessToast, showErrorToast } from '@/utils/toastNotification'

type ChangePasswordFormSchema = {
    currentPassword: string
    newPassword: string
    confirmNewPassword: string
}

type StatisticalFocalPointFormSchema = {
    lastName: string
    firstName: string
    officialEmail: string
    phoneNumber: string
}

const validationSchema: ZodType<ChangePasswordFormSchema> = z
    .object({
        currentPassword: z
            .string({ required_error: 'Please enter your current password' })
            .min(1, { message: 'Please enter your current password' }),
        newPassword: z
            .string({ required_error: 'Please enter a new password' })
            .min(8, { message: 'Password must be at least 8 characters' }),
        confirmNewPassword: z
            .string({ required_error: 'Please confirm your new password' })
            .min(1, { message: 'Please confirm your new password' }),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        message: 'Passwords do not match',
        path: ['confirmNewPassword'],
    })

const statisticalFocalPointValidationSchema: ZodType<StatisticalFocalPointFormSchema> = z.object({
    lastName: z
        .string({ required_error: 'Please enter last name' })
        .min(1, { message: 'Please enter last name' }),
    firstName: z
        .string({ required_error: 'Please enter first name' })
        .min(1, { message: 'Please enter first name' }),
    officialEmail: z
        .string({ required_error: 'Please enter official email' })
        .email({ message: 'Please enter a valid email address' }),
    phoneNumber: z
        .string({ required_error: 'Please enter phone number' })
        .min(1, { message: 'Please enter phone number' }),
})

const Settings = () => {
    const [isSubmitting, setSubmitting] = useState<boolean>(false)
    const [isFocalPointSubmitting, setFocalPointSubmitting] = useState<boolean>(false)

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ChangePasswordFormSchema>({
        resolver: zodResolver(validationSchema),
        mode: 'onChange',
    })

    const {
        control: focalPointControl,
        handleSubmit: handleFocalPointSubmit,
        formState: { errors: focalPointErrors },
        reset: resetFocalPoint,
    } = useForm<StatisticalFocalPointFormSchema>({
        resolver: zodResolver(statisticalFocalPointValidationSchema),
        mode: 'onChange',
    })

    const onSubmit = async (data: ChangePasswordFormSchema) => {
        setSubmitting(true)
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000))
            console.log('Password updated:', data)
            reset()
            
            showSuccessToast('Your password has been updated successfully!')
        } catch (error) {
            showErrorToast('Failed to update password. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    const onFocalPointSubmit = async (data: StatisticalFocalPointFormSchema) => {
        setFocalPointSubmitting(true)
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000))
            console.log('Statistical Focal Point updated:', data)
            resetFocalPoint()
            
            showSuccessToast('Statistical Focal Point information has been updated successfully!')
        } catch (error) {
            showErrorToast('Failed to update Statistical Focal Point information. Please try again.')
        } finally {
            setFocalPointSubmitting(false)
        }
    }

    return (
        <div className="w-full overflow-x-hidden flex flex-col pb-6">
            <div className="w-full py-6 flex-1 flex flex-col">
                {/* Heading and Subtitle */}
                <h1 className="text-2xl font-bold mb-1" style={{ color: '#2563EB' }}>
                    Settings
                </h1>
                <p className="text-sm mb-4" style={{ color: '#4B5563' }}>
                    Manage your account, access resources, and update your country's statistical contact information.
                </p>

                {/* Change Password Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6" style={{ border: '1px solid #F3F4F6' }}>
                    <h2 className="text-lg font-bold mb-1" style={{ color: '#374151' }}>
                        Change Password
                    </h2>
                    <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
                        Update your account password to keep your profile secure.
                    </p>

                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-1">
                            <FormItem
                                label="Current Password"
                                invalid={Boolean(errors.currentPassword)}
                                errorMessage={errors.currentPassword?.message}
                                labelClass="!text-black !font-normal"
                                className="!mb-2"
                            >
                                <Controller
                                    name="currentPassword"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            type="password"
                                            placeholder="Enter current password"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>

                            <FormItem
                                label="New Password"
                                invalid={Boolean(errors.newPassword)}
                                errorMessage={errors.newPassword?.message}
                                labelClass="!text-black !font-normal"
                                className="!mb-2"
                            >
                                <Controller
                                    name="newPassword"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            type="password"
                                            placeholder="Enter new password"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>
                        </div>

                        <FormItem
                            label="Confirm New Password"
                            invalid={Boolean(errors.confirmNewPassword)}
                            errorMessage={errors.confirmNewPassword?.message}
                            labelClass="!text-black !font-normal"
                            className="!mb-2"
                        >
                            <Controller
                                name="confirmNewPassword"
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        type="password"
                                        placeholder="Confirm new password"
                                        className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                        {...field}
                                    />
                                )}
                            />
                        </FormItem>

                        <p className="text-sm mb-1" style={{ color: '#6B7280' }}>
                            Password must be at least 8 characters.
                        </p>

                        <div className="flex justify-end">
                            <Button
                                variant="solid"
                                size="lg"
                                type="submit"
                                loading={isSubmitting}
                                style={{ backgroundColor: '#2563EB' }}
                                className="!font-normal"
                            >
                                Update Password
                            </Button>
                        </div>
                    </Form>
                </div>

                {/* Statistical Focal Point Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mt-6" style={{ border: '1px solid #F3F4F6' }}>
                    <h2 className="text-lg font-bold mb-1" style={{ color: '#374151' }}>
                        Statistical Focal Point
                    </h2>
                    <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
                        Update the official contact person responsible for statistical reporting for your country.
                    </p>

                    <Form onSubmit={handleFocalPointSubmit(onFocalPointSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-1">
                            <FormItem
                                label="Last Name"
                                invalid={Boolean(focalPointErrors.lastName)}
                                errorMessage={focalPointErrors.lastName?.message}
                                labelClass="!text-black !font-normal"
                                className="!mb-2"
                            >
                                <Controller
                                    name="lastName"
                                    control={focalPointControl}
                                    render={({ field }) => (
                                        <Input
                                            placeholder="Enter last name"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>

                            <FormItem
                                label="First Name"
                                invalid={Boolean(focalPointErrors.firstName)}
                                errorMessage={focalPointErrors.firstName?.message}
                                labelClass="!text-black !font-normal"
                                className="!mb-2"
                            >
                                <Controller
                                    name="firstName"
                                    control={focalPointControl}
                                    render={({ field }) => (
                                        <Input
                                            placeholder="Enter first name"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-1">
                            <FormItem
                                label="Official Email"
                                invalid={Boolean(focalPointErrors.officialEmail)}
                                errorMessage={focalPointErrors.officialEmail?.message}
                                labelClass="!text-black !font-normal"
                                className="!mb-2"
                            >
                                <Controller
                                    name="officialEmail"
                                    control={focalPointControl}
                                    render={({ field }) => (
                                        <Input
                                            type="email"
                                            placeholder="Enter official email"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>

                            <FormItem
                                label="Phone Number"
                                invalid={Boolean(focalPointErrors.phoneNumber)}
                                errorMessage={focalPointErrors.phoneNumber?.message}
                                labelClass="!text-black !font-normal"
                                className="!mb-2"
                            >
                                <Controller
                                    name="phoneNumber"
                                    control={focalPointControl}
                                    render={({ field }) => (
                                        <Input
                                            placeholder="Enter phone number"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>
                        </div>

                        <div className="flex justify-end">
                            <Button
                                variant="solid"
                                size="lg"
                                type="submit"
                                loading={isFocalPointSubmitting}
                                style={{ backgroundColor: '#2563EB' }}
                                className="!font-normal"
                            >
                                Update
                            </Button>
                        </div>
                    </Form>
                </div>

                {/* External Resources Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mt-6" style={{ border: '1px solid #F3F4F6' }}>
                    <h2 className="text-lg font-bold mb-1" style={{ color: '#374151' }}>
                        External Resources
                    </h2>
                    <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
                        Access official Kimberley Process information and tools.
                    </p>

                    <div className="space-y-3">
                        {/* KP Website Link */}
                        <a
                            href="https://www.kimberleyprocess.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
                            style={{ 
                                backgroundColor: '#F9FAFB',
                                borderColor: '#E5E7EB'
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <HiGlobeAlt className="text-xl" style={{ color: '#6B7280' }} />
                                <span className="text-sm font-medium" style={{ color: '#374151' }}>
                                    KP Website
                                </span>
                            </div>
                            <HiExternalLink className="text-lg" style={{ color: '#9CA3AF' }} />
                        </a>

                        {/* Diamond-Related Links */}
                        <a
                           href="https://www.kimberleyprocess.com"
                           target="_blank"
                           rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
                            style={{ 
                                backgroundColor: '#F9FAFB',
                                borderColor: '#E5E7EB'
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <FaGem className="text-xl" style={{ color: '#6B7280' }} />
                                <span className="text-sm font-medium" style={{ color: '#374151' }}>
                                    Diamond-Related Links
                                </span>
                            </div>
                            <HiExternalLink className="text-lg" style={{ color: '#9CA3AF' }} />
                        </a>

                        {/* User Manual Link */}
                        <a
                            href="https://www.kimberleyprocess.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
                            style={{ 
                                backgroundColor: '#F9FAFB',
                                borderColor: '#E5E7EB'
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <MdMenuBook className="text-xl" style={{ color: '#6B7280' }} />
                                <span className="text-sm font-medium" style={{ color: '#374151' }}>
                                    User Manual
                                </span>
                            </div>
                            <HiExternalLink className="text-lg" style={{ color: '#9CA3AF' }} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Settings
