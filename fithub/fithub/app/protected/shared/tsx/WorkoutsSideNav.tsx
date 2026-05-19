"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "../scss/workouts-side-nav.scss";
import { faCalendarDays, faDumbbell, faPersonRunning } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function WorkoutsSideNav() {
  const pathname = usePathname();

  return (
    <div className="workouts-side-nav">
      <div className={`workouts-side-nav__link ${pathname === "/protected/workouts/exercise-repo" ? "workouts-side-nav__link--active" : ""}`}>
        <FontAwesomeIcon className={`${pathname === "/protected/workouts/exercise-repo" ? "workouts-side-nav__icon--active" : "workouts-side-nav__icon"}`} icon={faPersonRunning} />
        <Link href="/protected/workouts/exercise-repo">EXERCISE REPO</Link>
      </div>
      <div className={`workouts-side-nav__link ${pathname === "/protected/workouts/workout-repo" ? "workouts-side-nav__link--active" : ""}`}>
        <FontAwesomeIcon className={`${pathname === "/protected/workouts/workout-repo" ? "workouts-side-nav__icon--active" : "workouts-side-nav__icon"}`} icon={faDumbbell} />
        <Link href="/protected/workouts/workout-repo">WORKOUT REPO</Link>
      </div>
      <div className={`workouts-side-nav__link ${pathname === "/protected/workouts/week-planner" ? "workouts-side-nav__link--active" : ""}`}>
        <FontAwesomeIcon className={`${pathname === "/protected/workouts/week-planner" ? "workouts-side-nav__icon--active" : "workouts-side-nav__icon"}`} icon={faCalendarDays} />
        <Link href="/protected/workouts/week-planner">WEEK PLANNER</Link>
      </div>
    </div>
  );
}