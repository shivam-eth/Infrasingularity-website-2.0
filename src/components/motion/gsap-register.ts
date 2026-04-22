// Single-source GSAP plugin registration.
// Import this once at the top of any file that uses GSAP + ScrollTrigger.
// `registerPlugin` is idempotent, so importing this from many files is safe.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
