"use client";
import { createClient } from "@/lib/supabase/client";
import { faCircleXmark, faDumbbell, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";

type Exercise = {
  id: number;
  name: string;
  muscle_groups: string[];
  user_id: string;
  type: string;
  created_at: string;
};

export default function ExerciseCards() {
  const [editingExerciseId, setEditingExerciseId] = useState<number | null>(
    null,
  );
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState("All");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  //Exercise properties
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [muscleGroups, setMuscleGroups] = useState("");

  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(search.toLowerCase()) ||
      ex.muscle_groups.some((mg) =>
        mg.toLowerCase().includes(search.toLowerCase()),
      );
    const matchesMuscleGRoup =
      selectedMuscleGroup === "All" ||
      ex.muscle_groups.includes(selectedMuscleGroup);
    return matchesSearch && matchesMuscleGRoup;
  });

  const allMuscleGroups = [
    "All",
    ...Array.from(new Set(exercises.flatMap((ex) => ex.muscle_groups))),
  ];

  async function handleLoadExercises() {
    setIsLoading(true);
    setError(null);

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("NOT LOGGED IN LOG IN FAM");
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("Exercises")
      .select("*")
      .eq("user_id", user.id);

    console.log(data);
    setExercises(data ?? []);
  }

  async function handleUpdateExercises() {
    setIsLoading(true);
    setError(null);

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("NOT LOGGED IN");
      setIsLoading(false);
      return;
    }

    const { error } = await supabase
      .from("Exercises")
      .update({
        name: name,
        muscle_groups: muscleGroups.split(",").map((s) => s.trim()),
        type: type,
      })
      .eq("id", editingExerciseId);

    if (error) console.error(error.message);
  }

  useEffect(() => {
    handleLoadExercises();
  }, []);

  return (
    <div className="exercise-cards-wrapper">
      <div className="exercise-cards-wrapper__search-bar">
        <input
          className="exercise-cards-wrapper__search-bar__input"
          type="text"
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises..."
        />
      </div>
      <div className="exercise-cards-wrapper__filters">
        {allMuscleGroups.map((mg) => (
          <div
            key={mg}
            className={`muscle-group-filters__bubble ${selectedMuscleGroup === mg ? "muscle-group-filters__bubble--active" : ""}`}
            onClick={() => setSelectedMuscleGroup(mg)}
          >
            {mg}
          </div>
        ))}
      </div>
      <div className="exercise-cards">
        {filteredExercises.map((ex: Exercise) => (
          <div className="exercise-card" key={ex.id}>
            <div className="exercise-card__header">
              <div className="exercise-card__header__icon">
                <FontAwesomeIcon
                  icon={faDumbbell}
                  style={{ color: "#71717a" }}
                />
              </div>
              <div className="exercise-card__header__type">{ex.type}</div>
            </div>
            <div className="exercise-card__name">{ex.name}</div>
            <div className="exercise-card__muscle-group">
              {ex.muscle_groups.map((muscle) => (
                <div
                  className="exercise-card__muscle-group__muscle"
                  key={crypto.randomUUID()}
                >
                  {muscle}
                </div>
              ))}
            </div>
            <div className="exercise-card__edit-button">
              <FontAwesomeIcon
                onClick={() => {
                  if (editingExerciseId === ex.id) {
                    setEditingExerciseId(null);
                  } else {
                    setEditingExerciseId(ex.id);
                    setName(ex.name);
                    setType(ex.type);
                    setMuscleGroups(ex.muscle_groups.join(", "));
                  }
                }}
                icon={faPenToSquare}
                style={{ color: "rgb(255, 255, 255)" }}
              />
            </div>
            {editingExerciseId === ex.id && (
              <div className="exercise-card__edit-modal">
                <div className="exercise-card__edit-modal__title">
                  <FontAwesomeIcon onClick={() => {setEditingExerciseId(null)}} icon={faCircleXmark} style={{color: "rgb(255, 255, 255)",}} />
                  <p>EDIT EXERCISE</p>  
                </div>
                <div className="exercise-card__edit-modal__edit-name">
                  <h2>Exercise Name:</h2>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="exercise-card__edit-modal__edit-type">
                  <h2>Type:</h2>
                  <input
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  />
                </div>
                <div className="exercise-card__edit-modal__edit-muscle-groups">
                  <h2>Muscle Groups:</h2>
                  <input
                    value={muscleGroups}
                    onChange={(e) => setMuscleGroups(e.target.value)}
                  />
                </div>
                <div
                  className="exercise-card__edit-modal__submit-button"
                  onClick={handleUpdateExercises}
                >
                  SAVE CHANGES
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <Swiper
        className="exercise-cards--mobile"
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={50}
        slidesPerView={1}
        loop
      >
        {filteredExercises.map((ex: Exercise) => (
          <div className="exercise-card" key={ex.id}>
            <div className="exercise-card__header">
              <div className="exercise-card__header__icon">
                <FontAwesomeIcon
                  icon={faDumbbell}
                  style={{ color: "#71717a" }}
                />
              </div>
              <div className="exercise-card__header__type">{ex.type}</div>
            </div>
            <div className="exercise-card__name">{ex.name}</div>
            <div className="exercise-card__muscle-group">
              {ex.muscle_groups.map((muscle) => (
                <div
                  className="exercise-card__muscle-group__muscle"
                  key={crypto.randomUUID()}
                >
                  {muscle}
                </div>
              ))}
            </div>
            <div className="exercise-card__edit-button">
              <FontAwesomeIcon
                onClick={() => {
                  if (editingExerciseId === ex.id) {
                    setEditingExerciseId(null);
                  } else {
                    setEditingExerciseId(ex.id);
                    setName(ex.name);
                    setType(ex.type);
                    setMuscleGroups(ex.muscle_groups.join(", "));
                  }
                }}
                icon={faPenToSquare}
                style={{ color: "rgb(255, 255, 255)" }}
              />
            </div>
            {editingExerciseId === ex.id && (
              <div className="exercise-card__edit-modal">
                <div className="exercise-card__edit-modal__edit-name">
                  <h2>Name:</h2>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="exercise-card__edit-modal__edit-type">
                  <h2>Type:</h2>
                  <input
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  />
                </div>
                <div className="exercise-card__edit-modal__edit-muscle-groups">
                  <h2>Muscle Groups:</h2>
                  <input
                    value={muscleGroups}
                    onChange={(e) => setMuscleGroups(e.target.value)}
                  />
                </div>
                <div
                  className="exercise-card__edit-modal__submit-button"
                  onClick={handleUpdateExercises}
                >
                  SUBMIT
                </div>
              </div>
            )}
          </div>
        ))}
      </Swiper>
    </div>
  );
}
