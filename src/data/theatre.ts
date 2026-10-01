// Ed's stage work. Only the four productions named by the client are listed;
// add more here when supplied (year, venue and role are optional).
export interface StageCredit {
  production: string;
  role?: string;
  venue?: string;
  year?: string;
}

export const stageCredits: StageCredit[] = [
  { production: "Metamorphoses" },
  { production: "Deathtrap" },
  { production: "Noises Off" },
  { production: "The Fantasticks" },
];
