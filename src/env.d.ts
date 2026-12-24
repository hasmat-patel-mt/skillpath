// Types for the variables in .env (see .env.example).
interface ImportMetaEnv {
  readonly SANITY_PROJECT_ID?: string;
  readonly SANITY_DATASET?: string;
  readonly LESSONS_SOURCE?: 'files';
}

// The lighter lottie player (SVG only, no expressions) ships without its own types.
declare module 'lottie-web/build/player/lottie_light' {
  const lottie: import('lottie-web').LottiePlayer;
  export default lottie;
}
