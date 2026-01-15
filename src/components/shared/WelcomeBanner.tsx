import { useSessionUser } from '@/store/authStore'

const WelcomeBanner = () => {
    const { userName } = useSessionUser((state) => state.user)

    return (
        <div className="relative w-full rounded-2xl overflow-hidden mb-6 h-[210px]" >
            {/* Background Image */}
            <img
                src="/img/others/homeHeader.png"
                alt="Header Background"
                className="absolute inset-0 w-full h-full "
            />
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60 z-5 h-full" />
            
            {/* Content Container */}
            <div className="relative z-20 flex top-3 items-center h-full px-8">
                {/* User Illustration - Left Side */}
                <div className="flex-shrink-0 h-full flex items-center">
                    <img
                        src="/img/others/homeHeaderUser.png"
                        alt="User Illustration"
                        className="h-[255px] object-contain"
                    />
                </div>

                {/* Text Content - Right Side */}
                <div className="flex-1 flex flex-col justify-center text-white pl-6" style={{ maxWidth: '90%' }}>
                    <h1 
                        className="text-2xl mb-2 text-white"
                        style={{ fontFamily: 'Cabin, sans-serif' }}
                    >
                        Welcome, {userName || 'Jane Smith'} 👋
                    </h1>
                    <p 
                        className="text-base leading-relaxed text-white/90"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                        This area provides access to trade, production, certificate counts, and statistical analysis. Navigate through the menu to explore comprehensive data insights and reports tailored to your country's participation in the Kimberley Process.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default WelcomeBanner

