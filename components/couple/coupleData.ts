export interface Person {
  id: number;
  role: "Bride" | "Groom";
  name: string;
  parents: string[];
  description: string;
  image: string;
}

export const coupleData: Person[] = [
  {
    id: 1,
    role: "Bride",
    name: "Dolly",
    parents: [
      "Mr. Faisal Ahmad",
      "Mrs. Noor Saba Khatoon",
    ],
    description:
      "A beautiful soul with a heart full of kindness, laughter and dreams. She brings happiness wherever she goes.",
    image: "/couple/bride3.png",
  },
  {
    id: 2,
    role: "Groom",
    name: "Atif",
    parents: [
      "Mr. Neyaz Ahmad",
      "Mrs. Sarwari Khatoon",
    ],
    description:
      "A gentleman whose smile lights every room. Honest, caring and ready to begin a lifetime of love.",
    image: "/couple/groom7.png",
  },
];