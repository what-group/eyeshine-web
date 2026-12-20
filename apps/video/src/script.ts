export type Beat = "hello" | "night" | "morning" | "link" | "scan" | "result" | "torch" | "look" | "found" | "bye" | "reply"

export type Speaker = "didi" | "sister"

type Line = { beat: Beat; speaker: Speaker; say: string }

export const lines: readonly Line[] = [
  { beat: "hello", speaker: "didi", say: "Hi, you reached? Okay, good, good. Um, listen. Before you unpack, I have to tell you something. I never told you this." },
  { beat: "night", speaker: "didi", say: "So, my first night in the PG, na. I switch off the lights, I lie down, and there’s this... small red light. On the ceiling. Just looking at me." },
  { beat: "morning", speaker: "didi", say: "I didn’t sleep that whole night. I sat there with my bag on my lap till morning. And in the morning I see, it’s only the smoke detector." },
  { beat: "link", speaker: "didi", say: "But that night I didn’t know, na. I had no way to check. You have. I’ve sent you the download link, the app is called Eyeshine." },
  { beat: "scan", speaker: "didi", say: "Just stand in the middle of the room and press scan. It’ll see if any camera or mic or something is sending a signal." },
  { beat: "result", speaker: "didi", say: "And if it finds nothing, see, even the app will say, keep looking. So keep looking." },
  { beat: "torch", speaker: "didi", say: "Switch off the lights, put your torch on, and go slowly. If there’s a lens, it’ll shine back at you, like a cat’s eyes." },
  { beat: "look", speaker: "didi", say: "Then check everything yourself. Smoke detector, obviously. The clock, that painting, um, behind the mirror. Even the plant." },
  { beat: "found", speaker: "didi", say: "And if you find something, don’t touch it, okay? Take a photo, get out of that room, and call for help. The numbers are there in the app only. And then call me. Any time." },
  { beat: "bye", speaker: "didi", say: "I just don’t want you sitting up the whole night like I did. Okay? Go, check. I’m awake." },
  { beat: "reply", speaker: "sister", say: "Didi... I checked everything. Twice. Go to sleep now." },
]
