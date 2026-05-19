import HeroBanner from "./tsx/HeroBanner";
import WorkoutsCards from "./tsx/WorkoutsCards";
import './scss/hero-banner.scss';
import './scss/workouts-cards.scss'

export default function WorkoutsRepoPage() {
    return (
        <div>
            <HeroBanner />
            <WorkoutsCards />
        </div>
    )
}