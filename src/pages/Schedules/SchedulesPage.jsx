import React, { useState } from "react";
import Timetable from "./Timetable";
import ActionButton from "../../components/shared/ActionButton";

const commonSunday = [
  { time: "Descanso", class: "Até os guerreiros merecem descanso" }
];
// Kickboxing & Muaythai schedule, organized by training level (includes Geral/Funcional conditioning classes)
const kickboxingMuaythaiSchedule = {
  Segunda: [
    { time: "07:00 - 08:00", class: "Kick/Muay Geral" },
    { time: "18:00 - 19:00", class: "Kick/Muay Geral" },
    { time: "19:00 - 20:00", class: "Kick/Muay Avançados" }
  ],
  Terça: [
    { time: "18:00 - 19:00", class: "Kick/Muay Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Kick/Muay Geral" }
  ],
  Quarta: [
    { time: "07:00 - 08:00", class: "Kick/Muay Geral" },
    { time: "18:00 - 19:00", class: "Kick/Muay Geral" },
    { time: "19:00 - 20:00", class: "Kick/Muay Avançados" }
  ],
  Quinta: [
    { time: "18:00 - 19:00", class: "Kick/Muay Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Kick/Muay Geral" }
  ],
  Sexta: [
    { time: "07:00 - 08:00", class: "Kick/Muay Geral" },
    { time: "18:00 - 19:00", class: "Kick/Muay Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Kick/Muay Geral" }
  ],
  Sábado: [
    { time: "11:00 - 12:00", class: "Kick/Muay Geral" }
  ],
  Domingo: commonSunday
};

// Júnior Performance schedule, split by age group
const juniorPerformanceSchedule = {
  Segunda: [],
  Terça: [
    { time: "17:15 - 18:00", class: "JR Performance - Nível I (6-9 anos)" },
    { time: "18:00 - 19:00", class: "JR Performance - Nível II (10-12 anos)" }
  ],
  Quarta: [],
  Quinta: [
    { time: "17:15 - 18:00", class: "JR Performance - Nível I (6-9 anos)" },
    { time: "18:00 - 19:00", class: "JR Performance - Nível II (10-12 anos)" }
  ],
  Sexta: [],
  Sábado: [
    { time: "09:15 - 10:00", class: "JR Performance - Nível I (6-9 anos)" },
    { time: "10:00 - 11:00", class: "JR Performance - Nível II (10-12 anos)" }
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
    labels: ["JR Performance"],
    schedule: juniorPerformanceSchedule,
  },
];

const Schedules = () => {
  const [selected, setSelected] = useState("Todos");
  const [selectedDay, setSelectedDay] = useState("Toda a Semana");
  const selectedSchedule = scheduleOptions.find(opt => opt.key === selected)?.schedule;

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
          <p className="text-gray-400 max-w-2xl mx-auto px-4 text-md">
            TODAS AS AULAS TÊM DURAÇÃO DE 1H
          </p>
        </div>
      <div className="flex gap-4 justify-center mb-4 flex-wrap">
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
      <div className="flex gap-2 justify-center  flex-wrap max-w-4xl mx-auto">
        {dayOptions.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-lg font-bebas text-sm transition-all duration-300 border-2 
              ${selectedDay === day 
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