import { InstituteItem } from "../types/class";

export const INSTITUTE_SCHEDULES: InstituteItem[] = [
  {
    id: "siyes",
    name: "Siyes Institute",
    location: "Homagama",
    logo: "/images/institutes/siyes.jpg",
    phone: "+0768807675",
    mapUrl: "https://maps.app.goo.gl/QxRadp6KRAQ5mqu58",
    schedules: [
      {
        day: "Thursday",
        sessions: [
          {
            grade: "Grade 06 + Grade 07",
            time: "5:00 PM – 7:00 PM",
          },
        ],
      },
      {
        day: "Friday",
        sessions: [
          {
            grade: "Grade 08",
            time: "5:00 PM – 7:00 PM",
          },
        ],
      },
      {
        day: "Sunday",
        sessions: [
          {
            grade: "Grade 09",
            time: "2:00 PM – 4:00 PM",
          },
          {
            grade: "Grade 10",
            time: "4:00 PM – 6:00 PM",
          },
          {
            grade: "Grade 11",
            time: "6:00 PM – 8:30 PM",
          },
        ],
      },
    ],
  },
  {
    id: "thakshila",
    name: "Thakshila Institute",
    location: "Habarakada",
    logo: "/images/institutes/thakshila.jpeg",
    phone: "+94769622770",
    mapUrl: "https://maps.app.goo.gl/N4bCatEuRj4p2Pxt9",
    schedules: [
      {
        day: "Saturday",
        sessions: [
          {
            grade: "Grade 6",
            time: "5:30 PM – 7:00 PM"
          },
          {
            grade: "Grade 7",
            time: "9:00 AM – 11:00 AM"
          },
          {
            grade: "Grade 8",
            time: "11:00 AM – 1:00 PM"
          },
          {
            grade: "Grade 9",
            time: "7:00 PM – 9:00 PM"
          },
          {
            grade: "Grade 10",
            time: "3:30 PM – 5:30 PM",
          },
          {
            grade: "Grade 11",
            time: "1:00 PM – 3:00 PM",
          },
        ],
      },
    ],
  },
];