"use client";
import { faSquareXmark, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";


export default function AddExerciseModal () {

    return (
        <div className="add-exercise-modal">
            <div className="add-exercise-modal__close-button">
                {/* <FontAwesomeIcon onClick={openAddExerciseModal} icon={faSquareXmark} style={{color: "rgb(255, 255, 255)",}} />                     */}
            </div>          
            <div className="add-exercise-modal__form-wrapper">
                <div className="add-exercise-modal__form-wrapper__name">
                    <div className="add-exercise-modal__form-wrapper__name__label">Name</div>
                    <input className="add-exercise-modal__form-wrapper__name__input"></input>
                </div>
                <div className="add-exercise-modal__form-wrapper__muscle-groups">
                    <div className="add-exercise-modal__form-wrapper__muslce-groups__label">Muscle Groups</div>
                    <input className="add-exercise-modal__form-wrapper__muscle-groups__input"></input>
                </div>
                <div className="add-exercise-modal__form-wrapper__type">
                    <div className="add-exercise-modal__form-wrapper__type__label">Type</div>
                    <input className="add-exercise-modal__form-wrapper__type__input"></input>
                </div>
                <div className="add-exercise-modal__form-wrapper__submit-button">CREATE</div>
            </div>
        </div>
    )
}