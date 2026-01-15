import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import { HiInformationCircle, HiPhone } from 'react-icons/hi'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'
import { showSuccessToast, showErrorToast } from '@/utils/toastNotification'

type ContactFormSchema = {
    firstName: string
    lastName: string
    email: string
    subject: string
    message: string
}

const validationSchema: ZodType<ContactFormSchema> = z.object({
    firstName: z
        .string({ required_error: 'Please enter your first name' })
        .min(1, { message: 'Please enter your first name' }),
    lastName: z
        .string({ required_error: 'Please enter your last name' })
        .min(1, { message: 'Please enter your last name' }),
    email: z
        .string({ required_error: 'Please enter your email address' })
        .email({ message: 'Please enter a valid email address' }),
    subject: z
        .string({ required_error: 'Please enter a subject' })
        .min(1, { message: 'Please enter a subject' }),
    message: z
        .string({ required_error: 'Please enter your message' })
        .min(1, { message: 'Please enter your message' }),
})

const ContactUs = () => {
    const [isSubmitting, setSubmitting] = useState<boolean>(false)

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ContactFormSchema>({
        resolver: zodResolver(validationSchema),
        mode: 'onChange',
    })

    const onSubmit = async (data: ContactFormSchema) => {
        setSubmitting(true)
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000))
            console.log('Form submitted:', data)
            reset()
            
            showSuccessToast("Your message has been sent successfully! We'll get back to you within 3-5 business days.")
        } catch (error) {
            showErrorToast('Failed to send message. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    const handleClearForm = () => {
        reset()
    }

    return (
        <div className="w-full overflow-x-hidden flex flex-col pb-6">
            <div className="w-full py-6 flex-1 flex flex-col">
                {/* Heading and Subtitle - Outside both divs */}
                <h1 className="text-2xl font-bold mb-1" style={{ color: '#2563EB' }}>
                    Contact Support
                </h1>
                <p className="text-sm mb-6" style={{ color: '#4B5563' }}>
                    Send a message to the Kimberley Process support team.
                </p>

                {/* Two Column Layout - 80/20 */}
                <div className="flex flex-col lg:flex-row gap-6 flex-1">
                    {/* Left Side - Form (80%) */}
                    <div 
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6"
                        style={{ border: '1px solid #F3F4F6', width: '75%' }}
                    >
                        <Form onSubmit={handleSubmit(onSubmit)}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormItem
                                    label="First Name"
                                    invalid={Boolean(errors.firstName)}
                                    errorMessage={errors.firstName?.message}
                                    labelClass="!text-black !font-normal"
                                >
                                    <Controller
                                        name="firstName"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                placeholder="Enter your first name"
                                                className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                                {...field}
                                            />
                                        )}
                                    />
                                </FormItem>

                                <FormItem
                                    label="Last Name"
                                    invalid={Boolean(errors.lastName)}
                                    errorMessage={errors.lastName?.message}
                                    labelClass="!text-black !font-normal"
                                >
                                    <Controller
                                        name="lastName"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                placeholder="Enter your last name"
                                                className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                                {...field}
                                            />
                                        )}
                                    />
                                </FormItem>
                            </div>

                            <FormItem
                                label="Email Address"
                                invalid={Boolean(errors.email)}
                                errorMessage={errors.email?.message}
                                labelClass="!text-black !font-normal"
                            >
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            type="email"
                                            placeholder="Enter your email address"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>

                            <FormItem
                                label="Subject"
                                invalid={Boolean(errors.subject)}
                                errorMessage={errors.subject?.message}
                                labelClass="!text-black !font-normal"
                            >
                                <Controller
                                    name="subject"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            placeholder="Briefly describe your issue"
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>

                            <FormItem
                                label="Message"
                                invalid={Boolean(errors.message)}
                                errorMessage={errors.message?.message}
                                labelClass="!text-black !font-normal"
                            >
                                <Controller
                                    name="message"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            textArea
                                            rows={6}
                                            placeholder="Write your message here..."
                                            className="!bg-transparent !border-[#E5E7EB] !font-normal [&::placeholder]:!font-normal"
                                            {...field}
                                        />
                                    )}
                                />
                            </FormItem>

                            <div className="flex gap-4">
                                <Button
                                    variant="solid"
                                    size="lg"
                                    type="submit"
                                    loading={isSubmitting}
                                    style={{ backgroundColor: '#2563EB' }}
                                    className="!font-normal"
                                >
                                    Send Message
                                </Button>
                                <Button
                                    variant="default"
                                    size="lg"
                                    type="button"
                                    onClick={handleClearForm}
                                    className="!font-normal"
                                >
                                    Clear Form
                                </Button>
                            </div>
                        </Form>
                    </div>

                    {/* Right Side - Informational Card (20%) */}
                    <div 
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6"
                        style={{ border: '1px solid #F3F4F6', width: '25%' }}
                    >
                        <div className="flex flex-col items-center text-center">
                            {/* Information Icon */}
                            <div
                                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center my-4"
                                style={{ backgroundColor: '#DBEAFE' }}
                            >
                                <HiInformationCircle size={23} className="text-lg" style={{ color: '#2563EB' }} />
                            </div>

                            {/* Messages Section */}
                            <div className="my-6">
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    Messages sent here are
                                </p>
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    reviewed by the KP Secretariat
                                </p>
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    support team.
                                </p>
                            </div>

                            {/* Response Time Section */}
                            <div className="mb-6">
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    Typical response time: 3-5
                                </p>
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    business days.
                                </p>
                            </div>

                            {/* Assistance Details Section */}
                            <div className="mb-6">
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    Please include clear details to
                                </p>
                                <p className="text-lg" style={{ color: '#374151' }}>
                                    help us assist you faster.
                                </p>
                            </div>

                            {/* Immediate Assistance Section */}
                            <div className="w-full pt-6" style={{ borderTop: '1px solid #F3F4F6' }}>
                                <p className="text-lg pb-4" style={{ color: '#374151' }}>
                                    Need immediate assistance?
                                </p>
                                <div className="flex items-center justify-center gap-2">
                                    <HiPhone className="text-lg" style={{ color: '#2563EB' }} />
                                    <a
                                        href="tel:+15551234567"
                                        className="text-base font-medium hover:underline"
                                        style={{ color: '#2563EB' }}
                                    >
                                        +1 (555) 123-4567
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactUs
