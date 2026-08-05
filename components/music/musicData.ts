export interface Song {
  id: number;
  event: string;
  title: string;
  artist: string;
  audio: string;
  cover: string;
  themeColor: string;
}

export const music = {
  title: "Wedding Playlist",
  nowPlaying: "Now Playing",
};

export const playlist: Song[] = [
  // =========================
  // Mehndi
  // =========================
  {
    id: 0,
    event: "Mehndi",
    title: "Bismillah bismillah tere naam se shuru",
    artist: "Instrumental",
    audio: "/music/bismillah3.mp3",
    cover: "/events/mehndi.jpg",
    themeColor: "#84CC16",
  },
  {
    id: 1,
    event: "Mehndi",
    title: "Mehndi Hai Rachnewali",
    artist: "Instrumental",
    audio: "/music/mehndi-hai-rachnewali.mp3",
    cover: "/events/mehndi.jpg",
    themeColor: "#84CC16",
  },
  {
    id: 2,
    event: "Mehndi",
    title: "London Thumakda",
    artist: "Instrumental",
    audio: "/music/london-thumakda.mp3",
    cover: "/events/mehndi.jpg",
    themeColor: "#84CC16",
  },
  {
    id: 3,
    event: "Mehndi",
    title: "Gallan Goodiyaan",
    artist: "Instrumental",
    audio: "/music/gallan-goodiyaan.mp3",
    cover: "/events/mehndi.jpg",
    themeColor: "#84CC16",
  },
  {
    id: 4,
    event: "Mehndi",
    title: "Cutiepie",
    artist: "Instrumental",
    audio: "/music/cutiepie.mp3",
    cover: "/events/mehndi.jpg",
    themeColor: "#84CC16",
  },
  {
    id: 5,
    event: "Mehndi",
    title: "Morni Banke",
    artist: "Instrumental",
    audio: "/music/morni-banke.mp3",
    cover: "/events/mehndi.jpg",
    themeColor: "#84CC16",
  },

  // =========================
  // Haldi
  // =========================
  {
    id: 6,
    event: "Haldi",
    title: "Din Shagna Da",
    artist: "Instrumental",
    audio: "/music/din-shagna-da.mp3",
    cover: "/events/haldi.png",
    themeColor: "#FACC15",
  },
  {
    id: 7,
    event: "Haldi",
    title: "Kabira",
    artist: "Instrumental",
    audio: "/music/kabira.mp3",
    cover: "/events/haldi.png",
    themeColor: "#FACC15",
  },
  {
    id: 8,
    event: "Haldi",
    title: "Mast Magan",
    artist: "Instrumental",
    audio: "/music/mast-magan.mp3",
    cover: "/events/haldi.png",
    themeColor: "#FACC15",
  },
  {
    id: 9,
    event: "Haldi",
    title: "Ve Maahi",
    artist: "Instrumental",
    audio: "/music/ve-maahi.mp3",
    cover: "/events/haldi.png",
    themeColor: "#FACC15",
  },
  {
    id: 10,
    event: "Haldi",
    title: "Jashn-E-Bahaara",
    artist: "Instrumental",
    audio: "/music/jashn-e-bahaara.mp3",
    cover: "/events/haldi.png",
    themeColor: "#FACC15",
  },

  // =========================
  // Wedding
  // =========================
  {
    id: 11,
    event: "Wedding",
    title: "Perfect",
    artist: "Ed Sheeran",
    audio: "/music/perfect.mp3",
    cover: "/events/wedding.png",
    themeColor: "#EC4899",
  },
  {
    id: 12,
    event: "Wedding",
    title: "Kesariya",
    artist: "Instrumental",
    audio: "/music/kesariya.mp3",
    cover: "/events/wedding.png",
    themeColor: "#EC4899",
  },
  {
    id: 13,
    event: "Wedding",
    title: "Raabta",
    artist: "Instrumental",
    audio: "/music/raabta.mp3",
    cover: "/events/wedding.png",
    themeColor: "#EC4899",
  },
  {
    id: 14,
    event: "Wedding",
    title: "Janam Janam",
    artist: "Instrumental",
    audio: "/music/janam-janam.mp3",
    cover: "/events/wedding.png",
    themeColor: "#EC4899",
  },
  {
    id: 15,
    event: "Wedding",
    title: "Heeriye",
    artist: "Instrumental",
    audio: "/music/heeriye.mp3",
    cover: "/events/wedding.png",
    themeColor: "#EC4899",
  },
  {
    id: 16,
    event: "Wedding",
    title: "Apna Bana Le",
    artist: "Instrumental",
    audio: "/music/apna-bana-le.mp3",
    cover: "/events/wedding.png",
    themeColor: "#EC4899",
  },

  // =========================
  // Reception
  // =========================
  {
    id: 17,
    event: "Reception",
    title: "Dil Diyan Gallan",
    artist: "Instrumental",
    audio: "/music/dil-diyan-gallan.mp3",
    cover: "/events/reception.jpg",
    themeColor: "#F97316",
  },
  {
    id: 18,
    event: "Reception",
    title: "Raataan Lambiyan",
    artist: "Instrumental",
    audio: "/music/raataan-lambiyan.mp3",
    cover: "/events/reception.jpg",
    themeColor: "#F97316",
  },
  {
    id: 19,
    event: "Reception",
    title: "Tera Ban Jaunga",
    artist: "Instrumental",
    audio: "/music/tera-ban-jaunga.mp3",
    cover: "/events/reception.jpg",
    themeColor: "#F97316",
  },
  {
    id: 20,
    event: "Reception",
    title: "Tum Mile",
    artist: "Instrumental",
    audio: "/music/tum-mile.mp3",
    cover: "/events/reception.jpg",
    themeColor: "#F97316",
  },
  {
    id: 21,
    event: "Reception",
    title: "Shayad",
    artist: "Instrumental",
    audio: "/music/shayad.mp3",
    cover: "/events/reception.jpg",
    themeColor: "#F97316",
  },
];