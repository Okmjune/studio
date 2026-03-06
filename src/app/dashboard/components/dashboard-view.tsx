"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import type { Note } from "@/lib/types";
import NoteList from "./note-list";
import NoteEditor from "./note-editor";
import { mockNotes } from "../data";
import SearchCommand from "./search-command";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export default function DashboardView() {
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(mockNotes[0]?.id || null);
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const handleNewNote = () => {
    const newNote = {
      id: `note-${Date.now()}`,
      title: "Untitled Note",
      content: "",
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      }
      if (e.key === "n" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleNewNote();
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const activeNote = useMemo(() => notes.find(note => note.id === activeNoteId), [notes, activeNoteId]);

  const handleNoteUpdate = (updatedNote: Note) => {
    setNotes(prevNotes => 
      prevNotes.map(note => note.id === updatedNote.id ? { ...updatedNote, updatedAt: new Date().toISOString() } : note)
    );
  };

  const handleNoteDelete = (noteId: string) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
    if (activeNoteId === noteId) {
        const remainingNotes = notes.filter(note => note.id !== noteId);
        setActiveNoteId(remainingNotes.length > 0 ? remainingNotes[0].id : null);
    }
  };
  
  const handleSelectNote = useCallback((id: string) => {
      setActiveNoteId(id);
      setIsSearchOpen(false);
  }, []);

  return (
    <div className="grid h-[calc(100vh-4rem)] md:grid-cols-[350px_1fr]">
      <SearchCommand open={isSearchOpen} onOpenChange={setIsSearchOpen} notes={notes} onSelectNote={handleSelectNote} />
      <NoteList
        notes={notes}
        activeNoteId={activeNoteId}
        onSelectNote={handleSelectNote}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        onSearchClick={() => setIsSearchOpen(true)}
      />
      <div className="border-l bg-background">
        {activeNote ? (
          <NoteEditor
            key={activeNote.id}
            note={activeNote}
            onUpdate={handleNoteUpdate}
            onDelete={handleNoteDelete}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-muted-foreground">
            <FileText className="h-16 w-16" />
            <h2 className="text-2xl font-semibold">No Note Selected</h2>
            <p>Select a note from the list or create a new one.</p>
            <Button onClick={handleNewNote}>Create New Note</Button>
          </div>
        )}
      </div>
    </div>
  );
}
