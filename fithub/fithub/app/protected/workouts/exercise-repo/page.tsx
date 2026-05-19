import Navbar from "../../shared/tsx/Navbar";
import HeroBanner from "./tsx/HeroBanner";
import ExerciseCards from "./tsx/ExerciseCards";
import './scss/hero-banner.scss';
import './scss/exercise-cards.scss'

export default function ExerciseRepoPage() {
    return (
        <div>
            <HeroBanner />
            <ExerciseCards />
        </div>
    )
}