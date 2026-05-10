"use client";

import { useMemo, useState } from "react";
import {
  IconBrain,
  IconCalendarPlus,
  IconCheck,
  IconClock,
  IconDeviceFloppy,
  IconDroplet,
  IconHistory,
  IconPlus,
  IconScale,
  IconSparkles,
  IconTrash,
} from "@tabler/icons-react";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";
import { cn } from "@/lib/utils";
import { type TaskCategory, todayValue, useStreakwiseStore } from "@/lib/store/useStreakwiseStore";

const tabs = ["Tasks", "Health", "Gym", "Food", "Mood"] as const;
type Tab = (typeof tabs)[number];
const categories: TaskCategory[] = ["Work", "Uni", "Personal"];

function formatDateLabel(date: string) {
  return new Intl.DateTimeFormat("en-AU", { weekday: "short", day: "numeric", month: "short" }).format(new Date(`${date}T12:00:00`));
}

function formatTimeLabel(time?: string) {
  if (!time) return undefined;
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: "2-digit" }).format(date);
}

export function LogScreen() {
  const [active, setActive] = useState<Tab>("Tasks");

  return (
    <div>
      <ScreenHeader overline="Add & track" title="Today's log" />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {tabs.map((tab) => (
          <Pill key={tab} active={active === tab} onClick={() => setActive(tab)}>
            {tab}
          </Pill>
        ))}
      </div>

      {active === "Tasks" && <TasksTab />}
      {active === "Health" && <HealthTab />}
      {active === "Gym" && <GymTab />}
      {active === "Food" && <FoodTab />}
      {active === "Mood" && <MoodTab />}
    </div>
  );
}

function TasksTab() {
  const tasks = useStreakwiseStore((state) => state.tasks);
  const addSharedTask = useStreakwiseStore((state) => state.addTask);
  const toggleTask = useStreakwiseStore((state) => state.toggleTask);
  const deleteTask = useStreakwiseStore((state) => state.deleteTask);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TaskCategory>("Work");
  const [time, setTime] = useState("");
  const [date, setDate] = useState(todayValue());
  const [addTo, setAddTo] = useState<"today" | "calendar">("today");
  const today = todayValue();
  const selectedDateTasks = tasks.filter((task) => task.date === date && task.date !== today);

  const addTask = () => {
    if (!title.trim()) return;
    addSharedTask({
      category,
      title: title.trim(),
      date: addTo === "today" ? today : date,
      time: time || undefined,
    });
    setTitle("");
    setTime("");
  };

  return (
    <div className="space-y-3">
      <Card className="space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((item) => (
            <Pill key={item} active={category === item} onClick={() => setCategory(item)}>
              {item}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          <Pill active={addTo === "today"} onClick={() => setAddTo("today")} className="px-2.5 py-1 text-[10px]">
            Today
          </Pill>
          <Pill active={addTo === "calendar"} onClick={() => setAddTo("calendar")} className="px-2.5 py-1 text-[10px]">
            Calendar
          </Pill>
        </div>
        <div className="flex gap-1.5">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && addTask()}
            placeholder="Add task"
            className="min-w-0 flex-1 rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
          />
          <input
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className="w-[86px] rounded-[10px] border border-border-secondary bg-bg-primary px-2 py-2 text-[12px] outline-none focus:border-streakwise-purple-500"
          />
        </div>
        <div className="flex gap-1.5">
          <input
            type="date"
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setAddTo(event.target.value === today ? "today" : "calendar");
            }}
            className="min-w-0 flex-1 rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[12px] outline-none focus:border-streakwise-purple-500"
          />
          <button
            aria-label="Add task"
            onClick={addTask}
            className="flex h-9 min-w-9 shrink-0 items-center justify-center gap-1.5 rounded-[10px] bg-streakwise-purple-500 px-3 text-[12px] font-semibold text-white"
          >
            {addTo === "calendar" ? <IconCalendarPlus className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
            {addTo === "calendar" ? "Plan" : "Add"}
          </button>
        </div>
      </Card>

      <Card className="space-y-2 bg-streakwise-purple-50/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Calendar</p>
            <p className="text-[13px] font-semibold text-streakwise-purple-700">{formatDateLabel(date)}</p>
          </div>
          <Badge tone="purple">{selectedDateTasks.length} planned</Badge>
        </div>
        {selectedDateTasks.length === 0 ? (
          <p className="text-[12px] text-text-tertiary">Pick a future date and add a task to plan ahead.</p>
        ) : (
          <div className="space-y-1">
            {selectedDateTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2 rounded-[10px] bg-bg-primary px-3 py-2">
                <IconCalendarPlus className="h-4 w-4 shrink-0 text-streakwise-purple-500" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-text-primary">{task.title}</p>
                  <p className="text-[10px] text-text-tertiary">
                    {task.category}
                    {task.time ? ` - ${formatTimeLabel(task.time)}` : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {categories.map((categoryName) => {
        const categoryTasks = tasks.filter((task) => task.category === categoryName && task.date === today);
        return (
          <Card key={categoryName} className="p-3">
            <div className="mb-1.5 flex items-center justify-between">
              <h2 className="text-[13px] font-semibold text-text-primary">{categoryName}</h2>
              <Badge tone={categoryName === "Uni" ? "blue" : categoryName === "Personal" ? "gold" : "purple"}>
                {categoryTasks.filter((task) => task.done).length}/{categoryTasks.length}
              </Badge>
            </div>
            <div className="divide-y divide-border-tertiary">
              {categoryTasks.length === 0 ? (
                <p className="py-3 text-[12px] text-text-tertiary">No tasks yet.</p>
              ) : (
                categoryTasks.map((task) => (
                  <div key={task.id} className="flex min-h-[36px] items-center gap-2 py-1.5">
                    <button
                      aria-label={`Toggle ${task.title}`}
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border-secondary text-transparent",
                        task.done && "border-streakwise-green-300 bg-streakwise-green-50 text-streakwise-green-700",
                      )}
                    >
                      <IconCheck className="h-3.5 w-3.5" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={cn("truncate text-[13px] text-text-primary", task.done && "text-text-tertiary line-through")}>{task.title}</p>
                      {task.time && (
                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-text-tertiary">
                          <IconClock className="h-3 w-3" />
                          {formatTimeLabel(task.time)}
                        </p>
                      )}
                    </div>
                    <button
                      aria-label={`Delete ${task.title}`}
                      onClick={() => deleteTask(task.id)}
                      className="rounded-md p-1 text-text-tertiary hover:bg-bg-secondary hover:text-streakwise-red-500"
                    >
                      <IconTrash className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function HealthTab() {
  const health = useStreakwiseStore((state) => state.health);
  const setHealth = useStreakwiseStore((state) => state.setHealth);
  const [waterUnit, setWaterUnit] = useState<"glasses" | "litres">("glasses");
  const waterLitres = Number((health.water * 0.25).toFixed(2));

  return (
    <div className="space-y-3">
      <Card className="space-y-4">
        <MetricHeader icon={<IconBrain className="h-4 w-4" />} title="Sleep" value={`${health.sleep} hrs`} />
        <input
          type="range"
          min={0}
          max={12}
          step={0.5}
          value={health.sleep}
          onChange={(event) => setHealth({ sleep: Number(event.target.value) })}
          className="w-full accent-[#534AB7]"
        />
      </Card>

      <Card className="space-y-3">
        <MetricHeader icon={<IconDroplet className="h-4 w-4" />} title="Water" value={waterUnit === "glasses" ? `${health.water} / 8 glasses` : `${waterLitres} / 2 L`} />
        <div className="flex gap-1.5">
          <Pill active={waterUnit === "glasses"} onClick={() => setWaterUnit("glasses")}>Glasses</Pill>
          <Pill active={waterUnit === "litres"} onClick={() => setWaterUnit("litres")}>Litres</Pill>
        </div>
        <div className="grid grid-cols-8 gap-1">
          {Array.from({ length: 8 }).map((_, index) => {
            const filled = index < health.water;
            return (
              <button
                key={index}
                aria-label={`${index + 1} glasses`}
                onClick={() => setHealth({ water: filled && index + 1 === health.water ? index : index + 1 })}
                className={cn("h-8 rounded-md bg-bg-secondary transition", filled && "bg-streakwise-purple-400")}
              />
            );
          })}
        </div>
        {waterUnit === "litres" && (
          <input
            type="range"
            min={0}
            max={2}
            step={0.25}
            value={waterLitres}
            onChange={(event) => setHealth({ water: Math.round(Number(event.target.value) / 0.25) })}
            className="w-full accent-[#534AB7]"
          />
        )}
      </Card>

      <Card className="space-y-2">
        <MetricHeader icon={<IconScale className="h-4 w-4" />} title="Weight" value={health.weight ? `${health.weight} kg` : "Not set"} />
        <input
          inputMode="decimal"
          value={health.weight}
          onChange={(event) => setHealth({ weight: event.target.value })}
          placeholder="Weight in kg"
          className="w-full rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
        />
      </Card>
    </div>
  );
}

function GymTab() {
  const focus = useStreakwiseStore((state) => state.gymFocus);
  const setFocus = useStreakwiseStore((state) => state.setGymFocus);
  const exercises = useStreakwiseStore((state) => state.exercises);
  const addSharedExercise = useStreakwiseStore((state) => state.addExercise);
  const deleteExercise = useStreakwiseStore((state) => state.deleteExercise);
  const rememberWorkout = useStreakwiseStore((state) => state.rememberWorkout);
  const useRememberedWorkout = useStreakwiseStore((state) => state.useRememberedWorkout);
  const workoutMemory = useStreakwiseStore((state) => state.workoutMemory);
  const [name, setName] = useState("");
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(8);
  const [weight, setWeight] = useState(40);
  const rememberedCount = workoutMemory[focus]?.length ?? 0;

  const addExercise = () => {
    if (!name.trim()) return;
    addSharedExercise({ name: name.trim(), sets, reps, weight });
    setName("");
  };

  return (
    <div className="space-y-3">
      <Card className="space-y-2.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Focus</p>
        <div className="flex flex-wrap gap-1.5">
          {["Push", "Pull", "Legs", "Cardio", "Rest"].map((item) => (
            <Pill key={item} active={focus === item} onClick={() => setFocus(item)}>{item}</Pill>
          ))}
        </div>
      </Card>

      <Card className="space-y-2 bg-streakwise-green-50/70">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-streakwise-green-700">
              <IconHistory className="h-4 w-4" />
              Workout memory
            </p>
            <p className="mt-0.5 text-[11px] text-text-secondary">Save your usual {focus.toLowerCase()} routine and load it next time.</p>
          </div>
          <Badge tone={rememberedCount > 0 ? "green" : "neutral"}>{rememberedCount} saved</Badge>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <Button variant="secondary" onClick={() => rememberWorkout(focus)} disabled={exercises.length === 0}>Remember</Button>
          <Button variant="secondary" onClick={() => useRememberedWorkout(focus)} disabled={rememberedCount === 0}>Use saved</Button>
        </div>
      </Card>

      <Card className="space-y-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Exercise name"
          className="w-full rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
        />
        <div className="grid grid-cols-3 gap-1.5">
          <NumberField label="Sets" value={sets} onChange={setSets} />
          <NumberField label="Reps" value={reps} onChange={setReps} />
          <NumberField label="Kg" value={weight} onChange={setWeight} step={2.5} />
        </div>
        <Button onClick={addExercise} className="w-full">
          <IconPlus className="h-4 w-4" />
          Add exercise
        </Button>
      </Card>

      <Card className="p-3">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-text-primary">{focus} session</h2>
          <Badge tone="green">{exercises.length} exercises</Badge>
        </div>
        <div className="space-y-1">
          {exercises.map((exercise) => (
            <div key={exercise.id} className="flex items-center gap-2 rounded-[10px] bg-bg-secondary px-3 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-text-primary">{exercise.name}</p>
                <p className="text-[11px] text-text-tertiary">{exercise.sets} x {exercise.reps} @ {exercise.weight}kg</p>
              </div>
              <button aria-label={`Delete ${exercise.name}`} onClick={() => deleteExercise(exercise.id)} className="rounded-md p-1 text-text-tertiary hover:text-streakwise-red-500">
                <IconTrash className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FoodTab() {
  const [text, setText] = useState("");
  const foods = useStreakwiseStore((state) => state.foods);
  const addSharedFood = useStreakwiseStore((state) => state.addFood);
  const deleteFood = useStreakwiseStore((state) => state.deleteFood);

  const addFood = () => {
    if (!text.trim()) return;
    addSharedFood({ text: text.trim(), calories: 450, protein: 25, carbs: 50, fat: 14 });
    setText("");
  };

  const totals = useMemo(
    () =>
      foods.reduce(
        (acc, food) => ({
          calories: acc.calories + food.calories,
          protein: acc.protein + food.protein,
          carbs: acc.carbs + food.carbs,
          fat: acc.fat + food.fat,
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 },
      ),
    [foods],
  );

  return (
    <div className="space-y-3">
      <Card className="space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-text-tertiary">
          <IconSparkles className="h-3.5 w-3.5 text-streakwise-purple-500" />
          AI estimate placeholder
        </div>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
          placeholder="e.g. chicken wrap, apple, iced coffee"
          className="w-full resize-none rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
        />
        <Button onClick={addFood} className="w-full">
          <IconPlus className="h-4 w-4" />
          Add meal
        </Button>
      </Card>

      <Card className="space-y-2">
        {foods.map((food) => (
          <div key={food.id} className="flex items-start gap-2 rounded-[10px] bg-bg-secondary px-3 py-2">
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-text-primary">{food.text}</p>
              <p className="mt-0.5 text-[11px] text-text-tertiary">
                {food.calories} cal - P {food.protein}g - C {food.carbs}g - F {food.fat}g
              </p>
            </div>
            <button aria-label={`Delete ${food.text}`} onClick={() => deleteFood(food.id)} className="rounded-md p-1 text-text-tertiary hover:text-streakwise-red-500">
              <IconTrash className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        <div className="border-t border-border-tertiary pt-2 text-[12px]">
          <div className="flex justify-between font-semibold text-text-primary">
            <span>Total</span>
            <span>{totals.calories} cal</span>
          </div>
          <p className="mt-0.5 text-text-tertiary">
            P {totals.protein}g - C {totals.carbs}g - F {totals.fat}g
          </p>
        </div>
      </Card>
    </div>
  );
}

function MoodTab() {
  const mood = useStreakwiseStore((state) => state.mood);
  const setMood = useStreakwiseStore((state) => state.setMood);
  const moods = ["Very low", "Low", "Okay", "Good", "Great"];

  return (
    <Card className="space-y-4">
      <div className="text-center">
        <div className="text-5xl">{mood.score}</div>
        <p className="mt-2 text-[13px] font-semibold text-text-primary">{moods[mood.score - 1]}</p>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((item) => (
          <button
            key={item}
            onClick={() => setMood({ score: item })}
            className={cn("rounded-[10px] bg-bg-secondary py-2 text-[13px] font-semibold text-text-secondary", mood.score === item && "bg-streakwise-purple-500 text-white")}
          >
            {item}
          </button>
        ))}
      </div>
      <textarea
        value={mood.note}
        onChange={(event) => setMood({ note: event.target.value })}
        rows={4}
        placeholder="How are you feeling today?"
        className="w-full resize-none rounded-[10px] border border-border-secondary bg-bg-primary px-3 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
      />
      <Button className="w-full">
        <IconDeviceFloppy className="h-4 w-4" />
        Save mood
      </Button>
      <div className="flex justify-between rounded-[10px] bg-bg-secondary px-3 py-2">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <div key={`${day}-${index}`} className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-medium text-text-tertiary">{day}</span>
            <span className={cn("h-2.5 w-2.5 rounded-full", index < mood.score ? "bg-streakwise-green-300" : "bg-border-secondary")} />
          </div>
        ))}
      </div>
    </Card>
  );
}

function MetricHeader({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-text-primary">
        <span className="text-text-tertiary">{icon}</span>
        {title}
      </div>
      <span className="text-[12px] font-semibold text-streakwise-purple-700">{value}</span>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
}) {
  return (
    <label>
      <span className="mb-1 block text-[10px] font-medium text-text-tertiary">{label}</span>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full rounded-[10px] border border-border-secondary bg-bg-primary px-2 py-2 text-[13px] outline-none focus:border-streakwise-purple-500"
      />
    </label>
  );
}
