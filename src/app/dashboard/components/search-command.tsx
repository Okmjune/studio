"use client";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { FileText } from "lucide-react";
import type { Note } from "@/lib/types";

interface SearchCommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notes: Note[];
  onSelectNote: (noteId: string) => void;
}

export default function SearchCommand({ open, onOpenChange, notes, onSelectNote }: SearchCommandProps) {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search by title or content..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Notes">
          {notes.map((note) => (
            <CommandItem
              key={note.id}
              value={`${note.title} ${note.content}`}
              onSelect={() => onSelectNote(note.id)}
            >
              <FileText className="mr-2 h-4 w-4" />
              <span>{note.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
