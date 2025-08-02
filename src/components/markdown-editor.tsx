
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Bold, Code, Heading1, Heading2, Heading3, Heading4, Image as ImageIcon, Italic, Link, List,
  ListOrdered, Pilcrow, Quote, Redo, Strikethrough, Undo,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string;
}

export function MarkdownEditor({ value, onChange, height = '400px' }: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });

  useEffect(() => {
    const words = value.trim().split(/\s+/).filter(Boolean);
    setWordCount(words.length);
  }, [value]);
  
  const updateCursorPosition = () => {
    if (textareaRef.current) {
      const text = textareaRef.current.value.substring(0, textareaRef.current.selectionStart);
      const lines = text.split('\n');
      setCursorPos({
        line: lines.length,
        col: lines[lines.length - 1].length + 1
      });
    }
  };

  const applyFormat = (format: string, level?: number) => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    let newText = '';
    let cursorOffset = 0;

    const apply = (prefix: string, suffix: string = prefix) => {
      newText = `${prefix}${selectedText}${suffix}`;
      cursorOffset = prefix.length;
    };

    const applyLinePrefix = (prefix: string) => {
      let lineStart = start;
      while(lineStart > 0 && value[lineStart -1] !== '\n') {
        lineStart--;
      }
      const lineEnd = end;
      const originalLine = value.substring(lineStart, lineEnd);
      const newContent = prefix + originalLine;
      const fullNewText = value.substring(0, lineStart) + newContent + value.substring(lineEnd);
      onChange(fullNewText);
      textarea.focus();
      return;
    }
    
    switch (format) {
      case 'bold': apply('**'); break;
      case 'italic': apply('*'); break;
      case 'strikethrough': apply('~~'); break;
      case 'code': apply('`'); break;
      case 'code-block': apply('\n```\n', '\n```\n'); cursorOffset = 4; break;
      case 'link': newText = `[${selectedText}](url)`; cursorOffset = 1; break;
      case 'quote': applyLinePrefix('> '); return;
      case 'heading': applyLinePrefix(`${'#'.repeat(level || 1)} `); return;
      case 'ul': applyLinePrefix('- '); return;
      case 'ol': applyLinePrefix('1. '); return;
      default: break;
    }
    
    const fullNewText = value.substring(0, start) + newText + value.substring(end);
    onChange(fullNewText);
    
    setTimeout(() => {
        textarea.focus();
        if(selectedText.length > 0) {
            textarea.selectionStart = start + cursorOffset;
            textarea.selectionEnd = start + newText.length - cursorOffset;
        } else {
            textarea.selectionStart = textarea.selectionEnd = start + cursorOffset;
        }
    }, 0);
  };
  
  const ToolbarButton = ({ tooltip, onClick, children, isActive }) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClick}
          className={cn('h-8 w-8', isActive && 'bg-muted')}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom"><p>{tooltip}</p></TooltipContent>
    </Tooltip>
  );

  return (
    <TooltipProvider delayDuration={0}>
    <div className="border rounded-md bg-background flex flex-col" style={{ height }}>
      <div className="p-2 border-b flex items-center gap-1 flex-wrap">
        <ToolbarButton tooltip="Bold" onClick={() => applyFormat('bold')}><Bold className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Italic" onClick={() => applyFormat('italic')}><Italic className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Strikethrough" onClick={() => applyFormat('strikethrough')}><Strikethrough className="h-4 w-4" /></ToolbarButton>
        <Separator orientation="vertical" className="h-6 mx-1" />
        <ToolbarButton tooltip="Heading 1" onClick={() => applyFormat('heading', 1)}><Heading1 className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Heading 2" onClick={() => applyFormat('heading', 2)}><Heading2 className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Heading 3" onClick={() => applyFormat('heading', 3)}><Heading3 className="h-4 w-4" /></ToolbarButton>
        <Separator orientation="vertical" className="h-6 mx-1" />
        <ToolbarButton tooltip="Blockquote" onClick={() => applyFormat('quote')}><Quote className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Bulleted List" onClick={() => applyFormat('ul')}><List className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Numbered List" onClick={() => applyFormat('ol')}><ListOrdered className="h-4 w-4" /></ToolbarButton>
        <Separator orientation="vertical" className="h-6 mx-1" />
        <ToolbarButton tooltip="Code" onClick={() => applyFormat('code')}><Code className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Link" onClick={() => applyFormat('link')}><Link className="h-4 w-4" /></ToolbarButton>
        <div className="flex-grow" />
        <Button variant={isPreview ? "secondary" : "ghost"} size="sm" onClick={() => setIsPreview(!isPreview)}>
          {isPreview ? "Editor" : "Preview"}
        </Button>
      </div>
      <div className="flex-grow relative overflow-auto">
        {isPreview ? (
          <div
            className="prose prose-sm md:prose-base dark:prose-invert max-w-none p-4"
            dangerouslySetInnerHTML={{ __html: value.replace(/\n/g, '<br />') }} // Simple preview
          />
        ) : (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyUp={updateCursorPosition}
            onClick={updateCursorPosition}
            className="absolute inset-0 w-full h-full p-4 resize-none bg-transparent border-0 outline-none font-code text-sm"
            placeholder="Write your content here..."
          />
        )}
      </div>
       <div className="p-2 border-t text-xs text-muted-foreground flex items-center justify-between">
        <span>{wordCount} words</span>
        <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
      </div>
    </div>
    </TooltipProvider>
  );
}

    