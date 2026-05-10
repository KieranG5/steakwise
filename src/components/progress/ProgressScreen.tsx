"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { IconChartBar, IconFlame, IconMoon, IconMoodSmile, IconScale } from "@tabler/icons-react";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";
import { todayValue, useStreakwiseStore } from "@/lib/store/useStreakwiseStore";

type Range = "7d" | "30d" | "90d";
type Category = "All" | "Work" | "Uni" | "Personal";

const ranges: Range[] = ["7d", "30d", "90d"];
const categories: Category[] = ["All", "Work", "Uni", "Personal"];

const weeklyData = [
  { day: "Mon", completion: 100, calories: 2180, sleep: 7.5, mood: 4, weight: 82.7 },
  { day: "Tue", completion: 60, calories: 2450, sleep: 6.5, mood: 3, weight: 82.6 },
  { day: "Wed", completion: 100, calories: 2300, sleep: 8, mood: 4, weight: 82.4 },
  { day: "Thu", completion: 67, calories: 2600, sleep: 6, mood: 3, weight: 82.5 },
  { day: "Fri", completion: 69, calories: 2100, sleep: 7.5, mood: 4, weight: 82.4 },
  { day: "Sat", completion: 25, calories: 0, sleep: 0, mood: 0, weight: 0 },
  { day: "Sun", completion: 0, calories: 0, sleep: 0, mood: 0, weight: 0 },
];

const categoryData: Record<Category, typeof weeklyData> = {
  All: weeklyData,
  Work: weeklyData.map((item) => ({ ...item, completion: Math.max(0, item.completion - 10) })),
  Uni: weeklyData.map((item) => ({ ...item, completion: item.day === "Tue" || item.day === "Thu" ? 50 : item.completion })),
  Personal: weeklyData.map((item) => ({ ...item, completion: item.day === "Fri" ? 85 : Math.max(0, item.completion - 20) })),
};

const streaks = [
  { name: "Sleep", days: 5, tone: "purple" },
  { name: "Water", days: 4, tone: "green" },
  { name: "Study", days: 3, tone: "blue" },
  { name: "Gym", days: 2, tone: "gold" },
];

export function ProgressScreen() {
  const [range, setRange] = useState<Range>("7d");
  const [category, setCategory] = useState<Category>("All");
  const tasks = useStreakwiseStore((state) => state.tasks);
  const health = useStreakwiseStore((state) => state.health);
  const foods = useStreakwiseStore((state) => state.foods);
  const mood = useStreakwiseStore((state) => state.mood);
  const today = todayValue();
  const todayLabel = new Intl.DateTimeFormat("en-AU", { weekday: "short" }).format(new Date(`${today}T12:00:00`));
  const todayTasks = tasks.filter((task) => task.date === today && (category === "All" || task.category === category));
  const todayCompletion = todayTasks.length ? Math.round((todayTasks.filter((task) => task.done).length / todayTasks.length) * 100) : 0;
  const todayCalories = foods.reduce((sum, food) => sum + food.calories, 0);
  const data = categoryData[category].map((item) =>
    item.day === todayLabel
      ? {
          ...item,
          completion: todayCompletion,
          calories: todayCalories,
          sleep: health.sleep,
          mood: mood.score,
          weight: Number(health.weight) || item.weight,
        }
      : item,
  );

  const summary = useMemo(() => {
    const loggedDays = data.filter((item) => item.completion > 0);
    const avgCompletion = Math.round(loggedDays.reduce((sum, item) => sum + item.completion, 0) / loggedDays.length);
    const avgSleep = (data.filter((item) => item.sleep > 0).reduce((sum, item) => sum + item.sleep, 0) / data.filter((item) => item.sleep > 0).length).toFixed(1);
    const avgMood = (data.filter((item) => item.mood > 0).reduce((sum, item) => sum + item.mood, 0) / data.filter((item) => item.mood > 0).length).toFixed(1);
    return { avgCompletion, avgSleep, avgMood };
  }, [data]);

  return (
    <div>
      <ScreenHeader overline="Trends" title="Progress" />

      <Card className="mb-3 space-y-2.5">
        <div>
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Range</p>
          <div className="flex flex-wrap gap-1.5">
            {ranges.map((item) => (
              <Pill key={item} active={range === item} onClick={() => setRange(item)}>
                {item}
              </Pill>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Category</p>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((item) => (
              <Pill key={item} active={category === item} onClick={() => setCategory(item)}>
                {item}
              </Pill>
            ))}
          </div>
        </div>
      </Card>

      <div className="mb-3 grid grid-cols-3 gap-1.5">
        <SummaryCard icon={<IconChartBar className="h-4 w-4" />} label="Complete" value={`${summary.avgCompletion}%`} />
        <SummaryCard icon={<IconMoon className="h-4 w-4" />} label="Sleep" value={`${summary.avgSleep}h`} />
        <SummaryCard icon={<IconMoodSmile className="h-4 w-4" />} label="Mood" value={summary.avgMood} />
      </div>

      <ChartCard title="Task completion" badge={`${range} · ${category}`}>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={data}>
            <CartesianGrid vertical={false} stroke="#ebe9f2" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={10} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip cursor={{ fill: "#EEEDFE" }} />
            <Bar dataKey="completion" radius={[6, 6, 0, 0]} fill="#534AB7" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Calories" badge="Target 2300">
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={data}>
            <CartesianGrid vertical={false} stroke="#ebe9f2" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={10} />
            <YAxis hide domain={[1800, 2800]} />
            <Tooltip />
            <Line type="monotone" dataKey="calories" stroke="#D85A30" strokeWidth={3} dot={{ r: 3 }} />
            <Line type="monotone" dataKey={() => 2300} stroke="#FAC775" strokeWidth={2} strokeDasharray="4 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Sleep duration" badge="7-9h goal">
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={data}>
            <CartesianGrid vertical={false} stroke="#ebe9f2" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={10} />
            <YAxis hide domain={[0, 10]} />
            <Tooltip />
            <Area type="monotone" dataKey="sleep" stroke="#1D9E75" fill="#E1F5EE" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <Card className="mb-3 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-text-primary">Streak leaders</h2>
          <Badge tone="gold">
            <IconFlame className="h-3 w-3" />
            Current
          </Badge>
        </div>
        <div className="space-y-1.5">
          {streaks.map((streak) => (
            <div key={streak.name} className="flex items-center gap-2 rounded-[10px] bg-bg-secondary px-3 py-2">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-text-primary">{streak.name}</p>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-bg-primary">
                  <div className={streakBarClass(streak.tone)} style={{ width: `${Math.min(100, streak.days * 12)}%` }} />
                </div>
              </div>
              <span className="text-[12px] font-semibold text-text-secondary">{streak.days}d</span>
            </div>
          ))}
        </div>
      </Card>

      <ChartCard title="Weight trend" badge="kg">
        <ResponsiveContainer width="100%" height={130}>
          <LineChart data={data.filter((item) => item.weight > 0)}>
            <CartesianGrid vertical={false} stroke="#ebe9f2" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={10} />
            <YAxis hide domain={["dataMin - 0.3", "dataMax + 0.3"]} />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#185FA5" strokeWidth={3} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function SummaryCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-[12px] bg-bg-secondary px-2.5 py-2">
      <div className="mb-1 flex items-center justify-between text-text-tertiary">
        <span className="text-[10px] font-medium">{label}</span>
        {icon}
      </div>
      <p className="text-[18px] font-semibold leading-none text-text-primary">{value}</p>
    </div>
  );
}

function ChartCard({ title, badge, children }: { title: string; badge: string; children: React.ReactNode }) {
  return (
    <Card className="mb-3 space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-text-primary">{title}</h2>
        <Badge tone="neutral">{badge}</Badge>
      </div>
      {children}
    </Card>
  );
}

function streakBarClass(tone: string) {
  const base = "h-full rounded-full";
  if (tone === "green") return `${base} bg-streakwise-green-300`;
  if (tone === "blue") return `${base} bg-streakwise-blue-600`;
  if (tone === "gold") return `${base} bg-streakwise-gold-400`;
  return `${base} bg-streakwise-purple-500`;
}
