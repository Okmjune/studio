import { Note } from "@/lib/types";

export const mockNotes: Note[] = [
  {
    id: "note-1",
    title: "Project Phoenix Kick-off",
    content: "Initial meeting notes for Project Phoenix. Key takeaways:\n- Finalize design language by EOW.\n- Setup staging environment.\n- Sync with marketing on launch strategy.",
    tags: ["project-phoenix", "meeting", "strategy"],
    createdAt: "2023-10-26T10:00:00Z",
    updatedAt: "2023-10-26T10:30:00Z",
  },
  {
    id: "note-2",
    title: "Brutalist UI/UX Principles",
    content: "A collection of thoughts on brutalist design:\n1. Raw, exposed materials (in our case, the grid, typography).\n2. Function over form.\n3. Lack of ornamentation. No shadows, no gradients, sharp corners.\n4. Bold, monochromatic or limited color palettes.",
    tags: ["design", "ui-ux", "brutalism", "inspiration"],
    createdAt: "2023-10-25T14:15:00Z",
    updatedAt: "2023-10-25T14:15:00Z",
  },
  {
    id: "note-3",
    title: "Q4 Content Calendar Ideas",
    content: "Brainstorming session for Q4 content.\n- Blog post on keyboard-first navigation.\n- Tutorial on using AI for tagging.\n- A deep dive into our tech stack (Next.js, Tailwind, Genkit).",
    tags: ["content-strategy", "brainstorming", "marketing"],
    createdAt: "2023-10-24T09:00:00Z",
    updatedAt: "2023-10-27T11:00:00Z",
  },
  {
    id: "note-4",
    title: "Server Action Patterns in Next.js 14",
    content: "Researching best practices for using Server Actions.\n- Form submissions with useFormState.\n- Handling loading and error states.\n- Revalidating data with revalidatePath.",
    tags: ["nextjs", "server-actions", "development"],
    createdAt: "2023-10-22T18:45:00Z",
    updatedAt: "2023-10-22T19:00:00Z",
  },
    {
    id: "note-5",
    title: "Grotesk Fonts Exploration",
    content: "Why Space Grotesk? It's a proportional, variable sans-serif font based on Colophon's fixed-width 'Space Mono'. It provides that 'technical' feel while being highly legible for body copy. Other alternatives considered: Neue Haas Grotesk, Akzidenz-Grotesk.",
    tags: ["typography", "design-system", "fonts"],
    createdAt: "2023-10-21T11:20:00Z",
    updatedAt: "2023-10-21T11:25:00Z",
  },
];
