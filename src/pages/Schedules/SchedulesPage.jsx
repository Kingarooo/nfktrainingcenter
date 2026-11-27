import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Timetable from "./Timetable";
import ActionButton from "../../components/shared/ActionButton";

const commonSunday = [
  { time: "Descanso", class: "Até os guerreiros merecem descanso" }
];
// Kickboxing & Muaythai schedule, organized by training level (includes Geral/Funcional conditioning classes)
const kickboxingMuaythaiSchedule = {
  Segunda: [
    { time: "07:00", class: "Kick/Muay Geral" },
    { time: "18:00", class: "Kick/Muay Geral" },
    { time: "19:00", class: "Kick/Muay Avançados" }
  ],
  Terça: [
    { time: "18:00", class: "Kick/Muay Funcional e Bag Workout" },
    { time: "19:00", class: "Kick/Muay Geral" }
  ],
  Quarta: [
    { time: "07:00", class: "Kick/Muay Geral" },
    { time: "18:00", class: "Kick/Muay Geral" },
    { time: "19:00", class: "Kick/Muay Avançados" }
  ],
  Quinta: [
    { time: "18:00", class: "Kick/Muay Funcional e Bag Workout" },
    { time: "19:00", class: "Kick/Muay Geral" }
  ],
  Sexta: [
    { time: "07:00", class: "Kick/Muay Geral" },
    { time: "18:00", class: "Kick/Muay Funcional e Bag Workout" },
    { time: "19:00", class: "Kick/Muay Geral" }
  ],
  Sábado: [
    { time: "11:00", class: "Kick/Muay Geral" }
  ],
  Domingo: commonSunday
};

// Júnior Performance schedule, split by age group
const juniorPerformanceSchedule = {
  Segunda: [],
  Terça: [
    { time: "17:15 - 18:00", class: "JR Performance I" },
    { time: "18:00", class: "JR Performance II" }
  ],
  Quarta: [],
  Quinta: [],
  Sexta: [
    { time: "17:15 - 18:00", class: "JR Performance I" },
    { time: "18:00", class: "JR Performance II" }
  ],
  Sábado: [
    { time: "09:15 - 10:00", class: "JR Performance I" },
    { time: "10:00", class: "JR Performance II" }
  ],
  Domingo: commonSunday
};

// Jiu-Jitsu (adultos) schedule, includes No-Gi category
const bjjSchedule = {
  Segunda: [
    { time: "12:00", class: "Jiu-Jitsu" },
    { time: "20:00", class: "Jiu-Jitsu" }
  ],
  Terça: [
    { time: "20:00", class: "No-Gi" }
  ],
  Quarta: [
    { time: "12:00", class: "Jiu-Jitsu" },
    { time: "20:00", class: "Jiu-Jitsu" }
  ],
  Quinta: [
    { time: "20:00", class: "Jiu-Jitsu" }
  ],
  Sexta: [
    { time: "12:00", class: "Jiu-Jitsu" },
    { time: "20:00", class: "Jiu-Jitsu" }
  ],
  Sábado: [
    { time: "12:00", class: "No-Gi" }
  ],
  Domingo: commonSunday
};

// Karate schedules (kids and adults)
const karateSchedule = {
  Segunda: [
    { time: "18:00", class: "Karatê Kids" },
    { time: "19:00", class: "Karatê Adultos" }
  ],
  Terça: [],
  Quarta: [
    { time: "18:00", class: "Karatê Kids" },
    { time: "19:00", class: "Karatê Adultos" }
  ],
  Quinta: [],
  Sexta: [],
  Sábado: [
    { time: "10:00", class: "Karatê Kids" },
    { time: "11:00", class: "Karatê Adultos" }
  ],
  Domingo: commonSunday
};

// Merge multiple schedules into one, sorted by time within each day, joining classes that share a time slot
const combineSchedules = (...schedules) => {
  const timeToMinutes = (time) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + (m || 0);
  };
  const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const combined = {};
  days.forEach((day) => {
    const sorted = schedules
      .flatMap((schedule) => schedule[day] || [])
      .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));

    const grouped = [];
    sorted.forEach((entry) => {
      const last = grouped[grouped.length - 1];
      if (last && last.time === entry.time) {
        last.class += `\n${entry.class}`;
      } else {
        grouped.push({ ...entry });
      }
    });
    combined[day] = grouped;
  });
  combined.Domingo = commonSunday;
  return combined;
};

const scheduleOptions = [
  {
    key: "Todos",
    labels: ["Todas as Modalidades"],
    schedule: combineSchedules(kickboxingMuaythaiSchedule, bjjSchedule, karateSchedule, juniorPerformanceSchedule),
  },
  {
    key: "Kickboxing",
    labels: ["Kickboxing", "Muaythai"],
    schedule: kickboxingMuaythaiSchedule,
  },
  {
    key: "Karaté",
    labels: ["Karatê Kids", "Karatê Adultos"],
    schedule: karateSchedule,
  },
  {
    key: "Jiu-Jitsu",
    labels: ["Jiu-Jitsu", "No-Gi"],
    schedule: bjjSchedule,
  },
  {
    key: "JR Performance",
    labels: ["JR Performance I (6-9 anos)", "JR Performance II (10-12 anos)"],
    schedule: juniorPerformanceSchedule,
  },
];

const daysByIndex = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

const Schedules = () => {
  const [selected, setSelected] = useState("Todos");
  const [desktopDay, setDesktopDay] = useState("Toda a Semana");
  const [mobileDay, setMobileDay] = useState("Hoje");
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  const [today, setToday] = useState(() => daysByIndex[new Date().getDay()]);
  const selectedDay = isMobile ? (mobileDay === "Hoje" ? today : mobileDay) : desktopDay;
  const selectedSchedule = scheduleOptions.find(opt => opt.key === selected)?.schedule;

  React.useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    let timer;
    const update = () => {
      const now = new Date();
      setToday(daysByIndex[now.getDay()]);
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      clearTimeout(timer);
      timer = setTimeout(update, midnight - now);
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Keep the URL hash in sync with the currently selected sport (no history entries)
  React.useEffect(() => {
    try {
      const encoded = encodeURIComponent(selected);
      if (decodeURIComponent(window.location.hash.replace('#', '')) !== selected) {
        window.history.replaceState(null, '', window.location.pathname + '#' + encoded);
      }
    } catch (err) {
      // ignore
    }
  }, [selected]);

  const dayOptions = [
    "Toda a Semana",
    "Segunda",
    "Terça", 
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
    "Domingo"
  ];

  // Filter schedule based on selected day
  const filteredSchedule = selectedDay === "Toda a Semana"
    ? selectedSchedule
    : {
        [selectedDay]: selectedDay === 'Domingo'
          ? commonSunday
          : (selectedSchedule?.[selectedDay] || [])
      };

  // Check if it's a single day view
  const isSingleDay = selectedDay !== "Toda a Semana";

  return (
    <div className="py-8">
      <div className="text-center mb-8">
          <h2 className="font-bebas text-5xl md:text-6xl mb-4 text-nfk-red">
            HORÁRIOS
          </h2>
        </div>
      <div className="flex gap-3 px-4 mb-4 sm:hidden">
        <div className="relative min-w-0 flex-1">
          <select
            aria-label="Modalidade"
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            className="w-full appearance-none rounded-lg border-2 border-white/30 bg-nfk-gray px-3 py-3 pr-9 font-bebas text-base text-white"
          >
            {scheduleOptions.map((option) => (
              <option key={option.key} value={option.key}>{option.labels.join(" / ")}</option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
        </div>
        <div className="relative min-w-0 flex-1">
          <select
            aria-label="Dia"
            value={mobileDay}
            onChange={(event) => setMobileDay(event.target.value)}
            className="w-full appearance-none rounded-lg border-2 border-white/30 bg-nfk-gray px-3 py-3 pr-9 font-bebas text-base text-white"
          >
            <option value="Hoje">Hoje</option>
            {dayOptions.map((day) => <option key={day} value={day}>{day}</option>)}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
        </div>
      </div>
      <div className="hidden sm:flex gap-4 justify-center mb-4 flex-wrap">
        {scheduleOptions.map((option) => (
          <ActionButton
            key={option.key}
            onClick={() => setSelected(option.key)}
            active={selected === option.key}
          >
            {option.labels.map((label, idx) => (
              <span key={idx} className="block leading-tight">{label}</span>
            ))}
          </ActionButton>
        ))}
      </div>

      {/* Day Selection */}
      <div className="hidden sm:flex gap-2 justify-center flex-wrap max-w-4xl mx-auto">
        {dayOptions.map((day) => (
          <button
            key={day}
            onClick={() => setDesktopDay(day)}
            className={`px-4 py-2 rounded-lg font-bebas text-sm transition-all duration-300 border-2 
              ${desktopDay === day
                ? 'bg-nfk-red/20 text-nfk-red border-nfk-red shadow-lg shadow-nfk-red/20' 
                : 'bg-white/10 text-white border-white/30 hover:bg-white/20 hover:border-white/50'
              }`}
          >
            {day}
          </button>
        ))}
      </div>

      <Timetable 
        schedule={filteredSchedule} 
        isSingleDay={isSingleDay}
        selectedSport={selected}
        selectedDay={selectedDay}
      />
    </div>
  );
};

export default Schedules;