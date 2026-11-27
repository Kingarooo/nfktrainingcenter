// Coaches for each modality
export const kickboxingCoach = {
  "Geral": "Filipe Albergaria",
  "Avançados": "Filipe Albergaria",
  "Funcional e Bag Workout": "Filipe Albergaria"
};

export const karateCoach = {
  "Karaté Adultos": "Pedro Paiva",
  "Karaté Kids": "Pedro Paiva",
};

export const jiujitsuCoach = {
  "Jiu Jitsu": "Marco Antonio (Marcão)"
};

export const jrPerformanceCoach = {
  "Júnior Performance": "Filipe Albergaria"
};

// Weekly schedule for Kickboxing & Muaythai, organized by training level
export const weeklySchedule = {
  "Segunda-feira": [
    { time: "07:00 - 08:00", class: "Geral" },
    { time: "18:00 - 19:00", class: "Geral" },
    { time: "19:00 - 20:00", class: "Avançados" }
  ],
  "Terça-feira": [
    { time: "18:00 - 19:00", class: "Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Geral" }
  ],
  "Quarta-feira": [
    { time: "07:00 - 08:00", class: "Geral" },
    { time: "18:00 - 19:00", class: "Geral" },
    { time: "19:00 - 20:00", class: "Avançados" }
  ],
  "Quinta-feira": [
    { time: "18:00 - 19:00", class: "Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Geral" }
  ],
  "Sexta-feira": [
    { time: "07:00 - 08:00", class: "Geral" },
    { time: "18:00 - 19:00", class: "Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Geral" }
  ],
  "Sábado": [
    { time: "11:00 - 12:00", class: "Geral" }
  ],
  "Domingo": [
    { time: "Descanso", class: "Até os guerreiros merecem descanso" }
  ]
};

// Legacy schedules for backwards compatibility
export const kickboxingSchedule = {
  Segunda: [
    { time: "07:00 - 08:00", class: "Geral" },
    { time: "18:00 - 19:00", class: "Geral" },
    { time: "19:00 - 20:00", class: "Avançados" }
  ],
  Terça: [
    { time: "18:00 - 19:00", class: "Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Geral" }
  ],
  Quarta: [
    { time: "07:00 - 08:00", class: "Geral" },
    { time: "18:00 - 19:00", class: "Geral" },
    { time: "19:00 - 20:00", class: "Avançados" }
  ],
  Quinta: [
    { time: "18:00 - 19:00", class: "Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Geral" }
  ],
  Sexta: [
    { time: "07:00 - 08:00", class: "Geral" },
    { time: "18:00 - 19:00", class: "Funcional e Bag Workout" },
    { time: "19:00 - 20:30", class: "Geral" }
  ],
  Sábado: [
    { time: "11:00 - 12:00", class: "Geral" }
  ],
  Domingo: [
    { time: "Descanso", class: "Até os guerreiros merecem descanso" }
  ]
};

export const jrPerformanceSchedule = {
  Terça: [
    { time: "17:15 - 18:00", class: "Nível I (6-9 anos)" },
    { time: "18:00 - 19:00", class: "Nível II (10-12 anos)" }
  ],
  Quinta: [
    { time: "17:15 - 18:00", class: "Nível I (6-9 anos)" },
    { time: "18:00 - 19:00", class: "Nível II (10-12 anos)" }
  ],
  Sábado: [
    { time: "09:15 - 10:00", class: "Nível I (6-9 anos)" },
    { time: "10:00 - 11:00", class: "Nível II (10-12 anos)" }
  ],
  Domingo: [
    { time: "Descanso", class: "Até os guerreiros merecem descanso" }
  ]
};

export const karateSchedule = {
  Segunda: [{ time: "18:00", class: "Karaté Kids" }, { time: "19:00", class: "Karaté Adultos" }],
  Quarta: [{ time: "18:00", class: "Karaté Kids" }, { time: "19:00", class: "Karaté Adultos" }],
  Sábado: [
    { time: "11:00", class: "Karaté Kids" },
    { time: "12:00", class: "Karaté Adultos" }
  ],
  Domingo: [{ time: "Descanso", class: "Até os guerreiros merecem descanso" }]
};

export const bjjSchedule = {
  Segunda: [{ time: "12:00", class: "Jiu Jitsu" }, { time: "20:00", class: "Jiu Jitsu" }],
  Terça: [{ time: "20:00", class: "No-Gi" }],
  Quarta: [{ time: "12:00", class: "Jiu Jitsu" }, { time: "20:00", class: "Jiu Jitsu" }],
  Quinta: [{ time: "20:00", class: "Jiu Jitsu" }],
  Sexta: [
    { time: "12:00", class: "Jiu Jitsu" },
    { time: "20:00", class: "Jiu Jitsu" }
  ],
  Sábado: [{ time: "12:00", class: "Jiu Jitsu" }],
  Domingo: [{ time: "Descanso", class: "Até os guerreiros merecem descanso" }]
};

