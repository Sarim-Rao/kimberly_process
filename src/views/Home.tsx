import WelcomeBanner from '@/components/shared/WelcomeBanner'
import StatCards from '@/components/shared/StatCards'
import InfoCards from '@/components/shared/InfoCards'

const Home = () => {
    return (
        <div className="w-full overflow-x-hidden  py-6">
            <WelcomeBanner />
            <StatCards />
            <InfoCards />
        </div>
    )
}

export default Home
