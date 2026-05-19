"use client";
import { createClient } from "@/lib/supabase/client";
import { faBolt, faStopwatch, faTableList } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

type Workout = {
    id: number;
    user_id: string;
    name: string;
    created_at: string;
}

export default function ExerciseCards() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleGetWorkoutExercises(workout: Workout) {
        console.log("Getting exercises for workout: " + workout);
    }

    async function handleLoadWorkouts() {
        console.log("DO SOMETHING PLEASE")
        setIsLoading(true);
        setError(null);

        const supabase = await createClient();

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            setError("NOT LOGGED IN WTF");
            setIsLoading(false);
            return;
        }

        const { data, error } = await supabase
            .from("Workouts")
            .select("*")
            .eq("user_id", user.id);

        console.log(data);
        console.log(error);
        console.log("HELLOOOOOO");
        setWorkouts(data ?? []);
    }

    useEffect(() => {
        handleLoadWorkouts();
    }, []);

    return (
        <div className="workouts-cards">
            {workouts.map((w: Workout) => (
                <div className="workout-card" key={w.id}>
                    <div className="workout-card__header">
                        <div className="workout-card__header__icon"><FontAwesomeIcon icon={faBolt} style={{color: "#00e3fd",}} /></div>
                        <div className="workout-card__header__type">PLACEHOLDER</div>
                    </div>
                    <div className="workout-card__name">{w.name}</div>
                    <div className="workout-card__no-of-exercises">
                        <FontAwesomeIcon icon={faTableList} style={{color: "#00e3fd",}} />
                        <p>6 EXERCISES</p>
                    </div>
                    <div className="workout-card__duration">
                        <FontAwesomeIcon icon={faStopwatch} style={{color: "#00e3fd",}} />
                        <p>60 MIN</p>
                    </div>  
                </div>
            ))}
        </div>
    )
}