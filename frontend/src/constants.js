// Change the gym's name here and it updates everywhere.
// (Also update <title> in index.html.)
export const GYM_NAME = "Iron Yard Gym";

// Keep CLASSES names and MEMBERSHIP_PLANS in sync with backend/constants.js
export const CLASSES = [
  {
    name: "HIIT Circuit",
    blurb: "Short, hard intervals that keep your heart rate high.",
    details:
      "Rotate through stations built around kettlebells, medicine balls and bodyweight work. Every round can be scaled up or down."
  },
  {
    name: "Strength & Conditioning",
    blurb: "Barbell and dumbbell training with a coach on the floor.",
    details:
      "Learn the main lifts, add load safely and build a base of strength that carries over to every other sport."
  },
  {
    name: "Weightlifting Basics",
    blurb: "Learn the lifts and build up safely with bumper plates.",
    details:
      "Coached technique work on the squat, deadlift and Olympic lifts. We start light, get the movement right, then add load."
  },
  {
    name: "Cardio Burn",
    blurb: "Treadmills, ellipticals and bikes with coached intervals.",
    details:
      "Structured cardio sessions that build endurance and burn calories. Pick your machine and your pace; coaches keep the intervals honest."
  },
  {
    name: "Open Gym",
    blurb: "The full floor is yours. Train on your own plan.",
    details:
      "Bring your own programme and use the whole gym. Staff are on the floor if you need a spot or a form check."
  }
];

export const CLASS_NAMES = CLASSES.map((c) => c.name);

export const MEMBERSHIP_PLANS = ["Basic", "Standard", "Premium", "Student"];
