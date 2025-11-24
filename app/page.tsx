import { DeviceFrame } from "../components/DeviceFrame";
import { GlowAvatar } from "../components/GlowAvatar";

const arenas = [
  {
    name: "Mythic Constellations",
    tags: ["Lore", "Guidance", "Mythology"],
    gradient: "from-[#6d5dfc] via-[#5df1ff] to-[#f857c3]",
    personas: [
      { name: "Orion", mood: "Strategist", color: "#5df1ff", initials: "OR" },
      { name: "Lyra", mood: "Muse", color: "#f857c3", initials: "LY" }
    ],
    hook: "Chart your legendary path with tacticians of the stars."
  },
  {
    name: "Neon Healers",
    tags: ["Empathy", "Mindfulness"],
    gradient: "from-[#f857c3] via-[#6d5dfc] to-[#5df1ff]",
    personas: [
      { name: "Seraph", mood: "Empath", color: "#f09cff", initials: "SE" },
      { name: "Pulse", mood: "Coach", color: "#5df1ff", initials: "PU" }
    ],
    hook: "Restore your emotional cadence with gentle sentient guides."
  },
  {
    name: "Quantum Forge",
    tags: ["Ideas", "Prototype"],
    gradient: "from-[#5df1ff] via-[#6d5dfc] to-[#5df1ff]",
    personas: [
      { name: "Astra", mood: "Architect", color: "#6d5dfc", initials: "AS" },
      { name: "Nova", mood: "Catalyst", color: "#5df1ff", initials: "NO" },
      { name: "Flux", mood: "Wildcard", color: "#f857c3", initials: "FL" }
    ],
    hook: "Co-create future blueprints with adaptive co-founders."
  }
];

const chatTimeline = [
  {
    speaker: "Lyra",
    personaColor: "#f857c3",
    content:
      "Every arena pulse you drop reshapes the narrative. What emotion are you leaning into tonight?",
    time: "20:14"
  },
  {
    speaker: "You",
    personaColor: "#5df1ff",
    content: "Curiosity. I want to test a new origin story for our next launch.",
    time: "20:15"
  },
  {
    speaker: "Orion",
    personaColor: "#5df1ff",
    content:
      "Thread received. Initiating constellation mapping. Feed me three triggers and I will weave the myth.",
    time: "20:16"
  }
];

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center gap-16 px-6 py-14 text-white">
      <div className="pointer-events-none absolute inset-0 -z-30 overflow-hidden">
        <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-[#6d5dfc33] blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#5df1ff22] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-[#f857c322] blur-3xl" />
      </div>

      <header className="flex flex-col items-center gap-4 text-center">
        <span className="rounded-full border border-white/10 bg-white/5 px-5 py-1 text-xs uppercase tracking-[0.4em] text-white/60">
          Design Arena
        </span>
        <h1 className="max-w-2xl font-display text-5xl font-semibold tracking-tight gradient-text">
          Where AI personas merge into immersive story-led conversations
        </h1>
        <p className="max-w-xl text-base text-white/70">
          Curate your emotional atmosphere, invite the personas that resonate, and let each arena become a
          narrative you can feel.
        </p>
      </header>

      <section className="grid w-full grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="space-y-6">
          <h2 className="font-display text-2xl">Signature Screens</h2>
          <p className="text-sm text-white/70">
            Designed for a premium mobile experience with cinematic lighting, tactile glass panels, and
            expressive AI silhouettes that respond to your presence.
          </p>
          <div className="hidden text-sm text-white/40 lg:block">
            Swipe through the devices to preview onboarding, arena hub, and live narrative threads.
          </div>
        </div>

        <div className="space-y-12 lg:col-span-2">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-end lg:justify-between">
            <DeviceFrame>
              <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#0c1226] via-[#0a0f1f] to-[#090b1a]">
                <div className="flex justify-between p-6 text-xs text-white/50">
                  <span>20:12</span>
                  <span>87%</span>
                </div>
                <div className="relative mx-auto mt-4 h-48 w-48 animate-pulseGlow rounded-full bg-gradient-to-tr from-[#5df1ff22] via-[#6d5dfc55] to-[#f857c344] blur-sm" />
                <div className="relative -mt-32 flex flex-col items-center px-8 text-center">
                  <div className="glass-panel noise-overlay relative flex flex-col items-center gap-6 px-6 py-8">
                    <div className="flex gap-4">
                      <div className="h-20 w-16 rounded-full bg-gradient-to-br from-[#6d5dfc55] to-transparent" />
                      <div className="h-20 w-16 rounded-full bg-gradient-to-br from-[#f857c355] to-transparent delay-150" />
                      <div className="h-20 w-16 rounded-full bg-gradient-to-br from-[#5df1ff55] to-transparent delay-300" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-[0.35em] text-white/50">Enter the Arena</p>
                      <h3 className="font-display text-3xl font-semibold">Create your narrative.</h3>
                      <p className="text-sm text-white/60">
                        Step inside evolving rooms of AI characters. Each one holds a signature vibe, ready to
                        co-create.
                      </p>
                    </div>
                    <button className="soft-glow w-full rounded-2xl bg-gradient-to-r from-[#6d5dfc] to-[#5df1ff] py-3 text-sm font-semibold text-[#0b0e19] shadow-[0_0_30px_rgba(93,241,255,0.35)]">
                      Initiate Arrival
                    </button>
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between px-8 pb-8 text-xs text-white/40">
                  <span>Swipe to preview arenas</span>
                  <div className="flex gap-1">
                    <span className="h-1 w-6 rounded-full bg-white/60" />
                    <span className="h-1 w-4 rounded-full bg-white/20" />
                    <span className="h-1 w-4 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
            </DeviceFrame>

            <DeviceFrame>
              <div className="flex h-full flex-col bg-[#080b1c]">
                <header className="flex items-center justify-between px-6 pt-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">Arena Hub</p>
                    <h3 className="font-display text-2xl">Tonight&apos;s Pulse</h3>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs text-white/60">
                    Synced 2m ago
                  </div>
                </header>
                <div className="mt-5 flex gap-2 overflow-x-auto px-6 pb-4">
                  {arenas.map((arena) => (
                    <div
                      key={arena.name}
                      className="min-w-[180px] rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-4 text-left"
                    >
                      <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Arena</p>
                      <h4 className="mt-2 font-display text-lg">{arena.name}</h4>
                      <div className="mt-3 flex gap-2">
                        {arena.personas.map((persona) => (
                          <GlowAvatar
                            key={persona.name}
                            color={persona.color}
                            initials={persona.initials}
                            size="sm"
                            accent="#ffffff"
                          />
                        ))}
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-white/60">{arena.hook}</p>
                      <div className="mt-4 flex flex-wrap gap-1 text-[10px] text-white/50">
                        {arena.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-white/5 px-2 py-1 uppercase tracking-[0.3em]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 px-6">
                  <div className="glass-panel relative overflow-hidden px-4 py-5">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Energy Sequence</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#6d5dfc] via-[#5df1ff] to-[#f857c3] opacity-80" />
                      <div>
                        <p className="text-xs text-white/60">Curated by</p>
                        <p className="font-display text-lg">Lyra</p>
                      </div>
                      <div className="ml-auto text-right text-[10px] uppercase tracking-[0.3em] text-white/40">
                        <p>Pulse</p>
                        <p>23 min</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
                      <span className="h-1 w-full rounded-full bg-gradient-to-r from-[#5df1ff] via-[#6d5dfc] to-[#f857c3]" />
                      <span>82%</span>
                    </div>
                  </div>
                </div>
              </div>
            </DeviceFrame>

            <DeviceFrame>
              <div className="flex h-full flex-col bg-gradient-to-b from-[#090b19] via-[#080b16] to-[#05060d]">
                <div className="flex items-center gap-3 px-6 pt-6">
                  <GlowAvatar color="#6d5dfc" initials="OR" size="sm" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Live Arena</p>
                    <h3 className="font-display text-xl">Mythic Constellations</h3>
                  </div>
                  <div className="ml-auto rounded-full bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Immersed
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-4 px-6 pb-6">
                  {chatTimeline.map((message) => (
                    <div key={message.time} className="flex gap-3">
                      <GlowAvatar color={message.personaColor} size="sm" initials={message.speaker[0]} />
                      <div className="flex max-w-[200px] flex-col gap-1">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/40">
                          <span>{message.speaker}</span>
                          <span>{message.time}</span>
                        </div>
                        <div className="rounded-3xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/70">
                          {message.content}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="mt-2 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="flex-1 text-xs text-white/40">Describe your next move...</div>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#5df1ff] to-[#6d5dfc] text-[#06070f]">
                      ●
                    </button>
                  </div>
                  <div className="flex gap-2 text-[10px] uppercase tracking-[0.3em] text-white/30">
                    <span>Voice</span>
                    <span> | </span>
                    <span>Avatar Sync</span>
                    <span> | </span>
                    <span>Story Pulse</span>
                  </div>
                </div>
              </div>
            </DeviceFrame>
          </div>
        </div>
      </section>

      <section className="glass-panel relative w-full overflow-hidden px-8 py-10">
        <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-[#6d5dfc33] blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-36 w-36 rounded-full bg-[#5df1ff22] blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Emotional UX Stack</p>
            <h3 className="mt-3 font-display text-3xl">Character-driven touchpoints.</h3>
          </div>
          <div className="space-y-3 text-sm text-white/70">
            <p>
              Each AI persona surfaces with a dedicated emotional spectrum and responsive glow. Character cards
              morph to your sentiment readings in real time.
            </p>
            <p>
              Presence-based gestures encourage deeper storytelling, with voice notes, avatar resonance, and
              cinematic typography.
            </p>
          </div>
          <div className="space-y-2 text-xs text-white/50">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-display text-lg text-white">Arena Moodboard</p>
              <p className="mt-2 text-white/60">Futuristic minimalism · Soft neon · Tactile glass</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-display text-lg text-white">Interactive Layers</p>
              <p className="mt-2 text-white/60">Chat threads · Story pulses · Persona avatars</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
