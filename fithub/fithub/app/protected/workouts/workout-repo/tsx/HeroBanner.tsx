"use client";

import { faSquareXmark, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function HeroBanner() {
    
    const [showAddWorkoutModal, setShowAddWorkoutModal] = useState(false);
    const [name, setName] = useState("");
    // const [muscleGroups, setMuscleGroups] = useState("");
    // const [type, setType] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null); 

    async function openAddExerciseModal() {
        showAddWorkoutModal ? setShowAddWorkoutModal(false) : setShowAddWorkoutModal(true);
        console.log("opening modal");
    }

    async function handleCreateExercise() {
        setIsLoading(true);
        setError(null); // since nothing has actually happened yet

        const supabase = await createClient(); // i assume this creates the link to supabase?

        const { data: { user } } = await supabase.auth.getUser(); // gets the details of the currently logged in user

        if (!user) {
            setError("NOT LOGGED IN LOG IN FAM");
            setIsLoading(false);
            return;
        }

        // const { error } = await supabase
        //     .from("Exercises")
        //     .insert({
        //         name: name,
        //         muscle_groups: muscleGroups.split(",").map(s => s.trim()),
        //         type: type,
        //         user_id: user.id,
        //     });
        
        if (error) {
            // setError(error.message);
            setIsLoading(false);
            return;
        }

        setName("");
        // setMuscleGroups("");
        // setType("");
        setShowAddWorkoutModal(false);
        setIsLoading(false);
    }

    return (
        <div className="hero-banner">
            <div className="hero-banner__text-wrap">
                <div className="hero-banner__text-wrap__title">WORKOUT REPO</div>
                <div className="hero-banner__text-wrap__subtext">Browse the library of our elite and your custom exercises</div>
            </div>
            <div className="hero-banner__add-button" onClick={openAddExerciseModal}>+ CREATE WORKOUT</div>


            {showAddWorkoutModal && (
                <div className="add-exercise-modal">
                    <div className="add-exercise-modal__close-button">
                        <FontAwesomeIcon onClick={openAddExerciseModal} icon={faSquareXmark} style={{color: "rgb(255, 255, 255)",}} />                    
                    </div>          
                    <div className="add-exercise-modal__form-wrapper">
                        <div className="add-exercise-modal__form-wrapper__name">
                            <div className="add-exercise-modal__form-wrapper__name__label">Name</div>
                            <input 
                                className="add-exercise-modal__form-wrapper__name__input"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="add-exercise-modal__form-wrapper__muscle-groups">
                            <div className="add-exercise-modal__form-wrapper__muslce-groups__label">Muscle Groups</div>
                            <input 
                                className="add-exercise-modal__form-wrapper__muscle-groups__input" 
                                // value={muscleGroups}
                                // onChange={(e) => setMuscleGroups(e.target.value)}
                                placeholder="e.g. chest, triceps"
                            />
                        </div>
                        <div className="add-exercise-modal__form-wrapper__type">
                            <div className="add-exercise-modal__form-wrapper__type__label">Type</div>
                            <input 
                                className="add-exercise-modal__form-wrapper__type__input" 
                                // value={type}
                                // onChange={(e) => setType(e.target.value)}
                            />
                        </div>
                        {error && <div className="add-exercise-modal__form-wrapper__error">{error}</div>}
                        <div 
                            className="add-exercise-modal__form-wrapper__submit-button"
                            onClick={handleCreateExercise}
                        >   
                            {isLoading ? "CREATING..." : "CREATE"}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}