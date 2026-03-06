"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Search, ArrowDownAZ, ArrowUpAZ, FileText } from "lucide-react";

import type { Note } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface NoteListProps {
  notes: Note[];
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  sortOrder: "desc" | "asc";
  onSortOrderChange: (order: "desc" | "asc") => void;
  onSearchClick: () => void;
}

export default function NoteList({
  notes,
  activeNoteId,
  onSelectNote,
  sortOrder,
  onSortOrderChange,
  onSearchClick,
}: NoteListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const sortedNotes = [...notes].sort((a, b) => {
    if (sortOrder === "desc") {
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    }
    return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
  });

  const filteredNotes = sortedNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col border-r">
      <div className="p-4 space-y-4">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Filter notes..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2 h-7" onClick={onSearchClick}>
                <span className="text-xs text-muted-foreground">[⌘K]</span>
            </Button>
        </div>
        <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase text-muted-foreground">
                {filteredNotes.length} Notes
            </span>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onSortOrderChange(sortOrder === "desc" ? "asc" : "desc")}>
                {sortOrder === "desc" ? <ArrowDownAZ className="h-4 w-4" /> : <ArrowUpAZ className="h-4 w-4" />}
            </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {filteredNotes.length > 0 ? (
            <div className="flex flex-col">
            {filteredNotes.map((note) => (
                <button
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className={cn(
                    "w-full p-4 text-left border-b",
                    activeNoteId === note.id
                    ? "bg-secondary"
                    : "hover:bg-muted/50"
                )}
                >
                <h3 className="font-semibold truncate">{note.title}</h3>
                <p className="text-sm text-muted-foreground truncate">{note.content.split('\n')[0]}</p>
                <p className="text-xs text-muted-foreground mt-2">
                    {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                </p>
                </button>
            ))}
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4">
                <FileText className="h-10 w-10 mb-4" />
                <h3 className="font-semibold">No notes found</h3>
                <p className="text-sm">Try adjusting your search or creating a new note.</p>
            </div>
        )}
      </div>
    </div>
  );
}
