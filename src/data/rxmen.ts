import sleepTop960 from "../assets/rxmen/sleep-top-960.webp";
import sleepTop1800 from "../assets/rxmen/sleep-top-1800.webp";
import sleepSystems960 from "../assets/rxmen/sleep-systems-960.webp";
import sleepSystems1800 from "../assets/rxmen/sleep-systems-1800.webp";
import sleepMobile from "../assets/rxmen/sleep-mobile.webp";
import qualifierTop960 from "../assets/rxmen/qualifier-top-960.webp";
import qualifierTop1800 from "../assets/rxmen/qualifier-top-1800.webp";
import qualifierAchievements960 from "../assets/rxmen/qualifier-achievements-960.webp";
import qualifierAchievements1800 from "../assets/rxmen/qualifier-achievements-1800.webp";
import qualifierMobile from "../assets/rxmen/qualifier-mobile.webp";

export interface Screen {
  small: string;
  large: string;
}

export interface BuiltPage {
  name: string;
  url: string;
  summary: string;
  desktop: [Screen, Screen];
  mobile: string;
}

export const builtPages: BuiltPage[] = [
  {
    name: "Sleep program page",
    url: "https://sleep.rxmen.in/sleepmasterypop",
    summary: "Responsive sections, an offer popup with a countdown, and the WhatsApp lead form with its API.",
    desktop: [
      { small: sleepTop960, large: sleepTop1800 },
      { small: sleepSystems960, large: sleepSystems1800 },
    ],
    mobile: sleepMobile,
  },
  {
    name: "Wellness qualifier page",
    url: "https://wellness.rxmen.in/qualifier",
    summary: "Responsive UI, the lead capture flow and the backend behind it.",
    desktop: [
      { small: qualifierTop960, large: qualifierTop1800 },
      { small: qualifierAchievements960, large: qualifierAchievements1800 },
    ],
    mobile: qualifierMobile,
  },
];
