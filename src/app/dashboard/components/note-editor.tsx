"use client";

import { useState, useTransition } from "react";
import type { Note } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Wand2, Trash2, FileDown, Loader2 } from "lucide-react";
import { suggestTagsAction } from "../actions";
import { useToast } from "@/hooks/use-toast";

interface NoteEditorProps {
  note: Note;
  onUpdate: (note: Note) => void;
  onDelete: (noteId: string) => void;
}

export default function NoteEditor({ note, onUpdate, onDelete }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tags, setTags] = useState<string[]>(note.tags);
  const [tagInput, setTagInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSave = () => {
    onUpdate({ ...note, title, content, tags });
    toast({ title: "Note Saved", description: `"${title}" has been updated.` });
  };
  
  const handleTagInputChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };
  
  const handleSuggestTags = () => {
    startTransition(async () => {
        const suggested = await suggestTagsAction(content);
        if (suggested.length > 0) {
            const newTags = [...new Set([...tags, ...suggested])];
            setTags(newTags.slice(0, 10)); // Limit total tags
            toast({ title: "Tags Suggested", description: "AI has added new tags based on your content." });
        } else {
            toast({ title: "No new tags found", description: "AI couldn't find any new relevant tags." });
        }
    });
  };

  const downloadAs = (format: "md" | "json") => {
    const noteData = { ...note, title, content, tags };
    let dataStr: string;
    let fileName: string;

    if (format === 'json') {
        dataStr = JSON.stringify(noteData, null, 2);
        fileName = `${noteData.title.replace(/\s/g, '_')}.json`;
    } else { // markdown
        dataStr = `# ${noteData.title}\n\n**Tags:** ${noteData.tags.join(', ')}\n\n---\n\n${noteData.content}`;
        fileName = `${noteData.title.replace(/\s/g, '_')}.md`;
    }
    
    const dataUri = 'data:text/plain;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', fileName);
    linkElement.click();
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleSave}
          placeholder="Note Title"
          className="border-0 border-b !rounded-none p-0 text-3xl font-bold tracking-tighter focus-visible:ring-0 h-auto"
        />
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleSave}
          placeholder="Start writing..."
          className="min-h-[400px] resize-none border-0 p-0 text-base leading-relaxed focus-visible:ring-0"
        />
      </div>
      <div className="border-t p-4 space-y-4">
        <div>
            <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                <Badge key={tag} variant="secondary" className="group pr-1">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="ml-1 opacity-50 group-hover:opacity-100">
                        <X className="h-3 w-3" />
                    </button>
                </Badge>
                ))}
            </div>
             <Input 
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagInputChange}
                placeholder="Add a tag and press Enter..."
                className="mt-2 h-8"
            />
        </div>
        <div className="flex items-center justify-between gap-2">
            <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleSuggestTags} disabled={isPending}>
                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                    Suggest Tags
                </Button>
                <Button variant="outline" size="sm" onClick={() => downloadAs('md')}><FileDown className="mr-2 h-4 w-4" /> Markdown</Button>
                <Button variant="outline" size="sm" onClick={() => downloadAs('json')}><FileDown className="mr-2 h-4 w-4" /> JSON</Button>
            </div>
            <Button variant="destructive" size="sm" onClick={() => onDelete(note.id)}>
                <Trash2 className="mr-2 h-4 w-4" /> Delete
            </Button>
        </div>
      </div>
    </div>
  );
}
