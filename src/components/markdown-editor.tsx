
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

    // A more robust regex to handle various markdown elements and split content correctly
    const blocks = content.split(/(\n!\[.*?\]\(.*?\)\n|\n```(?:[a-z]+)?\n[\s\S]*?\n```\n)/g);

    return (
        <div className="prose dark:prose-invert max-w-none p-4 prose-p:my-2 prose-h1:my-4 prose-h2:my-3 prose-h3:my-2">
            {blocks.map((block, index) => {
                if (!block) return null;

                // Handle image blocks
                if (block.match(/^\n!\[/)) {
                    const match = block.match(/!\[(.*?)\]\((.*?)\)/);
                    if (match) {
                        const [, alt, src] = match;
                        return (
                            <div key={index} className="my-4">
                                <img src={src} alt={alt} className="rounded-lg mx-auto max-h-96" />
                            </div>
                        );
                    }
                }
                
                // Handle code blocks
                if (block.match(/^\n```/)) {
                  const code = block.replace(/^\n```(?:[a-z]+)?\n|```\n$/g, '');
                  return (
                    <pre key={index} className="bg-muted/50 p-4 rounded-md my-4 overflow-x-auto">
                      <code className="font-code text-sm text-foreground">{code.trim()}</code>
                    </pre>
                  );
                }
                
                // Handle text blocks
                return block.split('\n').map((line, lineIndex) => {
                    if (line.trim() === '') return null;
                    
                    let processedLine = line
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\*(.*?)\*/g, '<em>$1</em>')
                        .replace(/`(.*?)`/g, '<code class="font-code bg-muted/50 px-1 py-0.5 rounded-sm">$1</code>')
                        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">$1</a>');

                    if (line.startsWith('### ')) {
                        return <h3 key={`${index}-${lineIndex}`} dangerouslySetInnerHTML={{ __html: processedLine.substring(4) }} />;
                    }
                    if (line.startsWith('## ')) {
                        return <h2 key={`${index}-${lineIndex}`} dangerouslySetInnerHTML={{ __html: processedLine.substring(3) }} />;
                    }
                    if (line.startsWith('# ')) {
                        return <h1 key={`${index}-${lineIndex}`} dangerouslySetInnerHTML={{ __html: processedLine.substring(2) }} />;
                    }
                    if (line.startsWith('- ')) {
                        return <li key={`${index}-${lineIndex}`} className="list-disc ml-6" dangerouslySetInnerHTML={{ __html: processedLine.substring(2) }} />;
                    }
                    if (/^\d+\.\s/.test(line)) {
                         return <li key={`${index}-${lineIndex}`} className="list-decimal ml-6" dangerouslySetInnerHTML={{ __html: processedLine.replace(/^\d+\.\s/, '') }} />;
                    }
                    if (line.startsWith('> ')) {
                        return <blockquote key={`${index}-${lineIndex}`} className="border-l-4 pl-4 italic" dangerouslySetInnerHTML={{ __html: processedLine.substring(2) }} />;
                    }
                    
                    return <p key={`${index}-${lineIndex}`} dangerouslySetInnerHTML={{ __html: processedLine }} />;
                });
            })}
        </div>
    );
};


export function MarkdownEditor({ value, onChange, height = '100%' }: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const words = value.trim() ? value.trim().split(/\s+/) : [];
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
      case 'image': newText = `\n![${selectedText}](url)\n`; cursorOffset = 3; break;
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
    <div className="border rounded-md bg-card flex flex-col" style={{ height }}>
      <div className="p-1 border-b flex items-center gap-1 flex-wrap shrink-0">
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
       <div className="p-2 border-t text-xs text-muted-foreground flex items-center justify-between shrink-0">
        <span>{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
        <span>{charCount} {charCount === 1 ? 'character' : 'characters'}</span>
      </div>
    </div>
    </TooltipProvider>
  );
}
