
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
  Bold, Code, Heading1, Heading2, Heading3, Link as LinkIcon, List,
  ListOrdered, Quote, Eye as EyeIcon, Image as ImageIcon, Italic
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string;
}

const SimpleMarkdownPreview = ({ content }: { content: string }) => {
    if (!content) return null;
    const blocks = content.trim().split(/(\n```(?:[a-z]+)?\n[\s\S]*?\n```\n)/g);

    return (
        <div className="prose dark:prose-invert max-w-none p-4">
        {blocks.map((block, index) => {
            if (!block) return null;
            if (block.startsWith('\n```')) {
            const code = block.replace(/(\n```(?:[a-z]+)?\n|\n```\n)/g, '');
            return (
                <pre key={index} className="bg-muted/50 p-4 rounded-md my-6 overflow-x-auto">
                <code className="font-code text-sm text-foreground">{code.trim()}</code>
                </pre>
            );
            }

            return block.split('\n').map((line, lineIndex) => {
                line = line.trim();
                if (line === '') return null; // Skip empty lines between paragraphs
                
                if (line.startsWith('### ')) {
                    return <h3 key={`${index}-${lineIndex}`}>{line.substring(4)}</h3>;
                }
                if (line.startsWith('## ')) {
                    return <h2 key={`${index}-${lineIndex}`}>{line.substring(3)}</h2>;
                }
                if (line.startsWith('# ')) {
                    return <h1 key={`${index}-${lineIndex}`}>{line.substring(2)}</h1>;
                }
                if (line.startsWith('- ')) {
                    return <li key={`${index}-${lineIndex}`}>{line.substring(2)}</li>
                }
                if (/^\d+\.\s/.test(line)) {
                    return <li key={`${index}-${lineIndex}`}>{line.replace(/^\d+\.\s/, '')}</li>
                }
                 if (line.startsWith('> ')) {
                    return <blockquote key={`${index}-${lineIndex}`}>{line.substring(2)}</blockquote>
                }
                return <p key={`${index}-${lineIndex}`}>{line}</p>;
            });
        })}
        </div>
    );
};


export function MarkdownEditor({ value, onChange, height = '400px' }: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const words = value.trim().split(/\s+/).filter(Boolean);
    setWordCount(words.length);
    setCharCount(value.length);
  }, [value]);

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
        while (lineStart > 0 && value[lineStart - 1] !== '\n') {
            lineStart--;
        }

        const lines = value.substring(lineStart, end).split('\n');
        const transformedLines = lines.map(line => `${prefix}${line}`).join('\n');
        
        const fullNewText = value.substring(0, lineStart) + transformedLines + value.substring(end);
        onChange(fullNewText);
        
        setTimeout(() => {
            textarea.focus();
            textarea.selectionStart = start + prefix.length;
            textarea.selectionEnd = end + (prefix.length * lines.length);
        }, 0);
        return;
    };
    
    switch (format) {
      case 'bold': apply('**'); break;
      case 'italic': apply('*'); break;
      case 'code': apply('`'); break;
      case 'code-block': apply('\n```\n', '\n```\n'); cursorOffset = 4; break;
      case 'link': newText = `[${selectedText}](url)`; cursorOffset = 1; break;
      case 'image': newText = `![${selectedText}](url)`; cursorOffset = 2; break;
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
  
  const ToolbarButton = ({ tooltip, onClick, children, isActive = false }: {tooltip: string, onClick: () => void, children: React.ReactNode, isActive?: boolean}) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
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
      <div className="p-1 border-b flex items-center gap-1 flex-wrap">
        <ToolbarButton tooltip="Bold (Ctrl+B)" onClick={() => applyFormat('bold')}><Bold className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Italic (Ctrl+I)" onClick={() => applyFormat('italic')}><Italic className="h-4 w-4" /></ToolbarButton>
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
        <ToolbarButton tooltip="Link" onClick={() => applyFormat('link')}><LinkIcon className="h-4 w-4" /></ToolbarButton>
        <ToolbarButton tooltip="Image" onClick={() => applyFormat('image')}><ImageIcon className="h-4 w-4" /></ToolbarButton>
        <div className="flex-grow" />
        <Button variant={isPreview ? "secondary" : "ghost"} size="sm" onClick={() => setIsPreview(!isPreview)} className="gap-2">
            <EyeIcon className="h-4 w-4" />
          {isPreview ? "Editor" : "Preview"}
        </Button>
      </div>
      <div className="flex-grow relative overflow-auto">
        {isPreview ? (
           <SimpleMarkdownPreview content={value} />
        ) : (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 w-full h-full p-4 resize-none bg-transparent border-0 outline-none font-code text-sm leading-relaxed"
            placeholder="Write your content here..."
          />
        )}
      </div>
       <div className="p-2 border-t text-xs text-muted-foreground flex items-center justify-between">
        <span>{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
        <span>{charCount} {charCount === 1 ? 'character' : 'characters'}</span>
      </div>
    </div>
    </TooltipProvider>
  );
}
