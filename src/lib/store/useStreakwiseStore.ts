"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TaskCategory = "Work" | "Uni" | "Personal";
export type Task = {
  id: string;
  category: TaskCategory;
  title: string;
  date: string;
  time?: string;
  done: boolean;
};

export type HealthLog = {
  sleep: number;
  water: number;
  weight: string;
};

export type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
};

export type FoodLog = {
  id: string;
  text: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type MoodLog = {
  score: number;
  note: string;
};

type WorkoutMemory = Record<string, Exercise[]>;

export type StreakwiseSnapshot = {
  tasks: Task[];
  health: HealthLog;
  gymFocus: string;
  exercises: Exercise[];
  workoutMemory: WorkoutMemory;
  foods: FoodLog[];
  mood: MoodLog;
};

type StreakwiseState = StreakwiseSnapshot & {
  tasks: Task[];
  health: HealthLog;
  gymFocus: string;
  exercises: Exercise[];
  workoutMemory: WorkoutMemory;
  foods: FoodLog[];
  mood: MoodLog;
  addTask: (task: Omit<Task, "id" | "done">) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setHealth: (patch: Partial<HealthLog>) => void;
  setGymFocus: (focus: string) => void;
  addExercise: (exercise: Omit<Exercise, "id">) => void;
  deleteExercise: (id: string) => void;
  rememberWorkout: (focus: string) => void;
  useRememberedWorkout: (focus: string) => void;
  addFood: (food: Omit<FoodLog, "id">) => void;
  deleteFood: (id: string) => void;
  setMood: (patch: Partial<MoodLog>) => void;
  getSnapshot: () => StreakwiseSnapshot;
  loadSnapshot: (snapshot: Partial<StreakwiseSnapshot>) => void;
};

export function todayValue() {
  return new Date().toISOString().slice(0, 10);
}

export function makeId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const seedDate = todayValue();

const initialTasks: Task[] = [
  { id: "task-1", category: "Work", title: "Review roster", date: seedDate, time: "08:00", done: true },
  { id: "task-2", category: "Uni", title: "Read lecture notes", date: seedDate, time: "10:30", done: false },
  { id: "task-3", category: "Personal", title: "Prep gym bag", date: seedDate, time: "17:00", done: false },
];

export const useStreakwiseStore = create<StreakwiseState>()(
  persist(
    (set, get) => ({
      tasks: initialTasks,
      health: { sleep: 7.5, water: 6, weight: "82.4" },
      gymFocus: "Push",
      exercises: [{ id: "ex-1", name: "Bench press", sets: 3, reps: 8, weight: 60 }],
      workoutMemory: {},
      foods: [{ id: "food-1", text: "Greek yoghurt, banana, honey", calories: 320, protein: 22, carbs: 48, fat: 5 }],
      mood: { score: 4, note: "" },
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, { ...task, id: makeId("task"), done: false }] })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
        })),
      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
      setHealth: (patch) => set((state) => ({ health: { ...state.health, ...patch } })),
      setGymFocus: (focus) => set({ gymFocus: focus }),
      addExercise: (exercise) => set((state) => ({ exercises: [...state.exercises, { ...exercise, id: makeId("ex") }] })),
      deleteExercise: (id) => set((state) => ({ exercises: state.exercises.filter((exercise) => exercise.id !== id) })),
      rememberWorkout: (focus) =>
        set((state) => ({
          workoutMemory: {
            ...state.workoutMemory,
            [focus]: state.exercises.map((exercise) => ({ ...exercise, id: makeId("ex") })),
          },
        })),
      useRememberedWorkout: (focus) => {
        const remembered = get().workoutMemory[focus];
        if (!remembered?.length) return;
        set({ exercises: remembered.map((exercise) => ({ ...exercise, id: makeId("ex") })) });
      },
      addFood: (food) => set((state) => ({ foods: [...state.foods, { ...food, id: makeId("food") }] })),
      deleteFood: (id) => set((state) => ({ foods: state.foods.filter((food) => food.id !== id) })),
      setMood: (patch) => set((state) => ({ mood: { ...state.mood, ...patch } })),
      getSnapshot: () => {
        const state = get();
        return {
          tasks: state.tasks,
          health: state.health,
          gymFocus: state.gymFocus,
          exercises: state.exercises,
          workoutMemory: state.workoutMemory,
          foods: state.foods,
          mood: state.mood,
        };
      },
      loadSnapshot: (snapshot) =>
        set((state) => ({
          tasks: snapshot.tasks ?? state.tasks,
          health: snapshot.health ?? state.health,
          gymFocus: snapshot.gymFocus ?? state.gymFocus,
          exercises: snapshot.exercises ?? state.exercises,
          workoutMemory: snapshot.workoutMemory ?? state.workoutMemory,
          foods: snapshot.foods ?? state.foods,
          mood: snapshot.mood ?? state.mood,
        })),
    }),
    {
      name: "streakwise-local-store",
    },
  ),
);
