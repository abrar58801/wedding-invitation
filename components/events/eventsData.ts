export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  decor: string;
  image: string;
}

export const events = [
  {
    id: 1,
    title: "Mehndi",
    date: "16 Sept 2026",
    time: "4:00 PM",
    decor: "Green",
    image: "/events/reception.jpg",
  },
  {
    id: 2,
    title: "Haldi",
    date: "17 Sept 2026",
    time: "10:00 AM",
    decor: "Yellow",
    image: "/events/reception.jpg",
  },
  {
    id: 3,
    title: "Wedding",
    date: "18 Sept 2026",
    time: "7:00 PM",
    decor: "Royal Pink",
    image: "/events/reception.jpg",
  },
  {
    id: 4,
    title: "Reception",
    date: "18 Sept 2026",
    time: "9:30 PM",
    decor: "Elegant",
    image: "/events/reception.jpg",
  },
];