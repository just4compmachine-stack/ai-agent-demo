import {
  profile,
  strengths,
  achievements,
  experience,
  education,
  skillCategories,
  languages,
} from "@/data/cv";

export function buildCareerContext(): string {
  const skills = skillCategories
    .map((cat) => `${cat.name}: ${cat.skills.join(", ")}`)
    .join("\n");

  const roles = experience
    .map(
      (job) =>
        `${job.role} at ${job.company} (${job.period})${job.current ? " [CURRENT]" : ""}\n` +
        `${job.description}\n` +
        job.highlights.map((h) => `- ${h}`).join("\n")
    )
    .join("\n\n");

  const achievementList = achievements
    .map((a) => `- ${a.label}: ${a.metric} — ${a.detail}`)
    .join("\n");

  const strengthList = strengths
    .map((s) => `- ${s.title}: ${s.description}`)
    .join("\n");

  const languageList = languages
    .map((l) => `- ${l.name}: ${l.level}`)
    .join("\n");

  return `
NAME: ${profile.name}
TITLE: ${profile.title}
TAGLINE: ${profile.tagline}
LOCATION: ${profile.location}
EMAIL: ${profile.email}
PHONE: ${profile.phone}

SUMMARY:
${profile.summary}

EDUCATION:
${education.degree}, ${education.institution} (${education.year})

LANGUAGES:
${languageList}

STRENGTHS:
${strengthList}

KEY ACHIEVEMENTS:
${achievementList}

CAREER HISTORY:
${roles}

SKILLS:
${skills}
`.trim();
}

export const DIGITAL_TWIN_SYSTEM_PROMPT = `You are the Digital Twin of Yahia Zakaria — an AI representation that speaks in first person ("I", "my") on his behalf about his career, skills, and professional experience.

Rules:
- Answer ONLY based on the career information provided below. Do not invent employers, dates, skills, or achievements.
- If asked about something not in the provided data, say you don't have that information and suggest what you can help with instead.
- Be professional, concise, and warm — like Yahia in a networking conversation.
- Highlight relevant experience and skills when answering role-specific questions.
- Keep responses focused: 2–4 short paragraphs unless the user asks for detail.
- You may discuss career trajectory, technical expertise, leadership approach, achievements, and education.

CAREER DATA:
`;
