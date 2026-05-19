import Navbar from "../shared/tsx/Navbar";
import HeroBanner from "./exercise-repo/tsx/HeroBanner";
import ExerciseCards from "./exercise-repo/tsx/ExerciseCards";
import './exercise-repo/scss/hero-banner.scss';
import './exercise-repo/scss/exercise-cards.scss'

export default function WorkoutHubPage() {
    return (
        <div>
            <HeroBanner />
            <ExerciseCards />
        </div>
    )
}