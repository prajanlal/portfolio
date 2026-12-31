
:root {
  --bg: #eef3fb;
  --ink: #14213d;
  --blue: #2857a4;
  --sun: #ffd343;
  --card: #fff;
  color-scheme: light;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #101a30;
    --ink: #e8eefb;
    --blue: #8db4f5;
    --card: #192744;
    color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --bg: #101a30;
  --ink: #e8eefb;
  --blue: #8db4f5;
  --card: #192744;
  color-scheme: dark;
}
* {
  box-sizing: border-box;
}
html {
  scroll-padding-top: env(safe-area-inset-top, 0px);
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font:
    1.05rem/1.6 "Bricolage Grotesque",
    system-ui,
    sans-serif;
}
main {
  max-width: 46rem;
  margin: auto;
  padding: 3rem 1.25rem;
}
h1 {
  font-size: clamp(2.6rem, 10vw, 4.5rem);
  line-height: 1;
  margin: 0 0 1rem;
}
h2 {
  color: var(--blue);
  margin: 3rem 0 1rem;
}
pre {
  background: #14213d;
  color: #fff;
  padding: 1.25rem;
  border-left: 0.5rem solid var(--sun);
  overflow-x: auto;
  font:
    0.9rem/1.7 "Fira Code",
    monospace;
}
article {
  background: var(--card);
  padding: 1rem 1.25rem;
  margin-bottom: 0.75rem;
  border-radius: 6px;
}
h3 {
  margin: 0;
}
p {
  margin: 0.4rem 0;
}
a {
  color: var(--blue);
}
button {
  all: unset;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  width: 100%;
  font-weight: 700;
}
button:focus-visible {
  outline: 2px solid var(--blue);
}
body {
  background: radial-gradient(
      60rem 30rem at 90% -5%,
      color-mix(in srgb, var(--sun) 35%, transparent),
      transparent
    ),
    radial-gradient(
      50rem 35rem at -10% 30%,
      color-mix(in srgb, var(--blue) 22%, transparent),
      transparent
    ),
    var(--bg);
  min-height: 100vh;
}
h1 {
  font-size: clamp(3rem, 13vw, 6rem);
  letter-spacing: -0.03em;
  color: var(--blue);
}
main > p:first-of-type {
  font-size: 1.3rem;
  max-width: 30rem;
}
pre {
  border-left: 0;
  border-top: 0.5rem solid var(--sun);
  border-radius: 14px;
  box-shadow: 0 20px 40px -20px #14213d;
  margin: 2rem 0;
}
h2 {
  font-size: 1.8rem;
  border-bottom: 3px solid var(--sun);
  padding-bottom: 0.25rem;
}
article {
  border-radius: 14px;
  padding: 1.25rem;
  border: 1px solid color-mix(in srgb, var(--blue) 25%, transparent);
  transition: border-color 0.2s;
}
article:hover {
  border-color: var(--blue);
}
.skills {
  background: var(--sun);
  color: #14213d;
  border-radius: 14px;
  padding: 1.25rem;
  margin: 2rem 0;
}
.skills h2 {
  margin: 0 0 0.75rem;
  color: #14213d;
  font-size: 2.2rem;
  border: 0;
}
.skills ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
.skills li {
  background: #14213d;
  color: #fff;
  font-weight: 700;
  padding: 0.5rem 1rem;
  border-radius: 999px;
}
body {
  background: var(--bg);
}
h1 {
  font-size: clamp(2.4rem, 8vw, 3.8rem);
  color: var(--ink);
}
h2,
.skills h2 {
  font-size: 1.35rem;
  color: var(--ink);
  border-bottom: 1px solid color-mix(in srgb, var(--blue) 35%, transparent);
}
.skills {
  background: none;
  color: var(--ink);
  padding: 0;
  margin: 2rem 0;
}
.skills li {
  background: var(--card);
  color: var(--ink);
  font-weight: 400;
  border: 1px solid color-mix(in srgb, var(--blue) 35%, transparent);
  border-radius: 6px;
}
pre {
  border: 0;
  border-radius: 8px;
  box-shadow: none;
}
article {
  border-radius: 8px;
}
.glow {
  position: fixed;
  top: 0;
  bottom: 0;
  left: -10px;
  width: 60px;
  z-index: -1;
  pointer-events: none;
  background: rgba(0, 183, 255, 0.95);
  filter: blur(45px) saturate(1.6);
  opacity: 0;
  animation: sweep 14s linear 8s infinite;
}
@keyframes sweep {
  0%,
  10%,
  20%,
  30% {
    opacity: 1;
  }
  5%,
  15%,
  25%,
  35% {
    opacity: 0.45;
  }
  0% {
    transform: translateX(0);
  }
  42.8% {
    transform: translateX(calc(100vw + 20px));
    opacity: 1;
  }
  42.9%,
  100% {
    opacity: 0;
    transform: translateX(calc(100vw + 20px));
  }
}
@media (prefers-reduced-motion: reduce) {
  .glow {
    display: none;
  }
}
.glow::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  right: 100%;
  width: 140px;
  background: linear-gradient(90deg, transparent, rgba(0, 183, 255, 0.8));
}
.glow {
  left: 0;
  right: 0;
  width: auto;
  filter: blur(20px);
  background: radial-gradient(
    circle at 50% 100%,
    rgba(255, 240, 150, 0.85) 0 8%,
    rgba(255, 170, 40, 0.65) 20%,
    rgba(255, 90, 90, 0.4) 38%,
    rgba(0, 183, 255, 0.25) 60%,
    transparent 78%
  );
  animation: rise 15s ease-in-out 8s forwards;
}
.glow::before {
  display: none;
}
@keyframes rise {
  0% {
    opacity: 0;
    transform: none;
  }
  20%,
  73% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
    transform: translateY(70%);
  }
}
body::after {
  content: "";
  position: fixed;
  left: 0;
  right: 0;
  bottom: -60px;
  height: 24px;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    #ffd400,
    #ff8a00,
    #ff2d20,
    #ff8a00,
    #ffd400
  );
  filter: blur(14px);
  opacity: 0;
  animation: across 6s linear 26s forwards;
}
@keyframes across {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  99% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(calc(-100vh - 120px));
  }
}
@media (prefers-reduced-motion: reduce) {
  body::after {
    display: none;
  }
}
.glow {
  display: none;
}
body::after {
  top: 0;
  bottom: 0;
  height: auto;
  background: linear-gradient(
    to top,
    transparent,
    rgba(255, 90, 90, 0.35) 25%,
    rgba(255, 160, 40, 0.5) 50%,
    rgba(255, 225, 100, 0.45) 70%,
    transparent
  );
  filter: blur(20px);
  animation: wash 19s linear 4s infinite;
}
@keyframes wash {
  0% {
    opacity: 0;
    transform: translateY(100%);
  }
  8% {
    opacity: 1;
  }
  38% {
    opacity: 1;
  }
  47.4%,
  100% {
    opacity: 0;
    transform: translateY(-100%);
  }
}
.glow {
  display: block;
  animation: first 33s ease-in-out 4s infinite;
}
body::after {
  animation: second 33s linear 4s infinite;
}
@keyframes first {
  0% {
    opacity: 0;
    transform: none;
  }
  6.1%,
  18.2% {
    opacity: 1;
    transform: none;
  }
  24.2%,
  100% {
    opacity: 0;
    transform: translateY(70%);
  }
}
@keyframes second {
  0%,
  42.4% {
    opacity: 0;
    transform: translateY(100%);
  }
  46.7% {
    opacity: 1;
  }
  60.6% {
    opacity: 1;
  }
  69.7%,
  100% {
    opacity: 0;
    transform: translateY(-100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .glow,
  body::after {
    display: none;
  }
}
nav {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}
button.tab {
  width: auto;
  padding: 0.4rem 1rem;
  border: 1px solid var(--blue);
  border-radius: 999px;
}
button.tab[aria-pressed="true"] {
  background: var(--blue);
  color: var(--bg);
}
:root {
  --bg: #101a30;
  --ink: #e8eefb;
  --blue: #8db4f5;
  --card: #192744;
  color-scheme: dark;
}
