import React, { useMemo, useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import cpp from "react-syntax-highlighter/dist/esm/languages/prism/cpp";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { atomOneLight } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { FiAlignLeft, FiCheck, FiCode, FiCopy, FiFileText } from "react-icons/fi";
import toast from "react-hot-toast";
import { useTheme } from "../../hooks/useTheme";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

SyntaxHighlighter.registerLanguage("cpp", cpp);

const CodeBlock = ({ code, language = "cpp", fileName = "solution.cpp" }) => {
  const [copied, setCopied] = useState(false);
  const [wrapLongLines, setWrapLongLines] = useState(false);
  const { theme } = useTheme();
  const lineCount = useMemo(() => (code ? code.split("\n").length : 0), [code]);
  const editorHeight = Math.min(Math.max(lineCount * 24 + 40, 220), 680);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Code copied to clipboard", {
        duration: 2000,
        position: "top-center",
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy code");
    }
  };

  return (
    <TooltipProvider delayDuration={250}>
      <Card className="my-4 w-full overflow-hidden rounded-2xl border-slate-200 bg-white shadow-xl shadow-slate-950/[0.06] dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/20">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 bg-slate-50/90 px-3 py-2.5 dark:bg-slate-900/80 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <Separator orientation="vertical" className="hidden h-5 sm:block" />
            <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <FiFileText className="shrink-0 text-violet-500" />
              <span className="truncate font-mono text-xs sm:text-sm">{fileName}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Badge className="hidden border-slate-200 bg-white font-mono text-[0.68rem] uppercase text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 sm:inline-flex">
              <FiCode className="mr-1" />
              {language}
            </Badge>
            <Badge className="hidden border-slate-200 bg-white font-mono text-[0.68rem] text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 md:inline-flex">
              {lineCount} lines
            </Badge>
            <Separator orientation="vertical" className="mx-1 h-6" />

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={
                    wrapLongLines
                      ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                      : ""
                  }
                  onClick={() => setWrapLongLines((current) => !current)}
                  aria-label={wrapLongLines ? "Disable line wrapping" : "Wrap long lines"}
                  aria-pressed={wrapLongLines}
                >
                  <FiAlignLeft />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {wrapLongLines ? "Disable line wrapping" : "Wrap long lines"}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopy}
                  aria-label={copied ? "Code copied" : "Copy code"}
                >
                  {copied ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{copied ? "Copied" : "Copy code"}</TooltipContent>
            </Tooltip>
          </div>
        </div>

        <Separator />

        <ScrollArea
          className="w-full max-h-[70vh] bg-[#f9fafb] dark:bg-[#1f2937]"
          style={{ height: `${editorHeight}px` }}
        >
          <SyntaxHighlighter
            language={language}
            style={theme === "dark" ? vscDarkPlus : atomOneLight}
            customStyle={{
              margin: 0,
              minHeight: "100%",
              minWidth: "100%",
              width: wrapLongLines ? "100%" : "max-content",
              padding: "1.5rem",
              background: theme === "dark" ? "#1f2937" : "#f9fafb",
              fontSize: "0.875rem",
              lineHeight: "1.6",
              overflow: "visible",
            }}
            lineNumberStyle={{
              minWidth: "2.75rem",
              paddingRight: "1rem",
              color: theme === "dark" ? "#64748b" : "#94a3b8",
              userSelect: "none",
            }}
            showLineNumbers
            wrapLines
            wrapLongLines={wrapLongLines}
          >
            {code}
          </SyntaxHighlighter>
        </ScrollArea>
      </Card>
    </TooltipProvider>
  );
};

export default CodeBlock;
