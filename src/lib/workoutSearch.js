// src/lib/workoutSearch.js
const norm = (s) => (s ?? "").toString().trim().toLowerCase();

/** Original exact-name search (case-insensitive) */
export function searchExercise(workouts, name) {
  const q = norm(name);
  const search = workouts.filter((w) => norm(w.name) === q);

  if (!search.length) {
    console.log("No matches found");
  } else {
    console.log("Results:");
    search.forEach((s) =>
      console.log(
        `${s.date} | ${s.name} | Type: ${s.type} | Sets: ${s.sets} | Reps: ${s.reps} | Weight: ${s.weight} lbs | ${
          s.isCompleted ? "Completed" : "Not completed"
        }`
      )
    );
  }
  return search;
}

/** Original muscle group search (case-insensitive) */
export function searchByGroup(workouts, muscleGroup) {
  const mg = workouts.filter((w) => norm(w.muscleGroup) === norm(muscleGroup));
  if (mg.length === 0) {
    console.log(`No workouts found under group, "${muscleGroup}"`);
  } else {
    console.log(`Workouts under, "${muscleGroup}"`);
    mg.forEach((m) =>
      console.log(
        `${m.name} | ${m.type} | ${m.sets} | ${m.reps} | ${m.weight} | ${m.muscleGroup} | ${
          m.isCompleted ? "Completed" : "Incomplete"
        }`
      )
    );
  }
  return mg;
}

/** Friendly filter used by the page (partial matches + multiple filters) */
export function filterWorkouts(workouts, { query, groups, types, durations, difficulties }) {
  const q = norm(query);
  const gset = new Set((groups || []).map(norm));
  const tset = new Set((types || []).map(norm));
  const dset = new Set((difficulties || []).map(norm));

  // Map duration labels to ranges
  const durRanges = (durations || []).map((d) => {
    switch (d) {
      case "Under 10 min":
        return [0, 9];
      case "10–20 min":
        return [10, 20];
      case "20–40 min":
        return [21, 40];
      case "40+ min":
        return [41, Infinity];
      default:
        return null;
    }
  }).filter(Boolean);

  return workouts.filter((w) => {
    // query: match name OR type OR muscleGroup
    if (q && ![w.name, w.type, w.muscleGroup].some((v) => norm(v).includes(q))) {
      return false;
    }
    if (gset.size && !gset.has(norm(w.muscleGroup))) return false;
    if (tset.size && !tset.has(norm(w.type))) return false;
    if (dset.size && !dset.has(norm(w.difficulty))) return false;

    if (durRanges.length) {
      const m = w.durationMinutes ?? 0;
      const inRange = durRanges.some(([min, max]) => m >= min && m <= max);
      if (!inRange) return false;
    }

    return true;
  });
}
