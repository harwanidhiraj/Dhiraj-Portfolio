import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Terminal as TerminalIcon,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  PROJECTS,
  PERSONAL_INFO,
  SOCIAL_LINKS,
  EXPERIENCES,
  EDUCATION,
  FREELANCE_SERVICES,
} from "@/constants";

interface CommandOutput {
  id: number;
  type: "command" | "response" | "error";
  content: React.ReactNode;
}

const TERMINAL_COMMANDS = [
  "help",
  "about",
  "services",
  "experience",
  "education",
  "skills",
  "projects",
  "contact",
  "resume",
  "clear",
  "exit",
] as const;

const Terminal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: 0,
      type: "response",
      content: (
        <div className="mb-2">
          <p>Welcome to {PERSONAL_INFO.name}'s Portfolio Terminal v1.0.0</p>
          <p>
            Type <span className="text-green-400">help</span> for commands, use{" "}
            <span className="text-green-400">Tab</span> to autocomplete, or{" "}
            <span className="text-green-400">↑/↓</span> for history.
          </p>
        </div>
      ),
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const getCommandResponse = (cmd: string): React.ReactNode | null => {
    switch (cmd) {
      case "help":
        return (
          <div className="grid grid-cols-[95px_1fr] sm:grid-cols-[115px_1fr] gap-1.5 sm:gap-2 text-xs sm:text-sm">
            <span className="text-green-400">about</span>{" "}
            <span>Learn about me</span>
            <span className="text-green-400">services</span>{" "}
            <span>Freelance services offered</span>
            <span className="text-green-400">experience</span>{" "}
            <span>Work history & roles</span>
            <span className="text-green-400">education</span>{" "}
            <span>Academic background</span>
            <span className="text-green-400">skills</span>{" "}
            <span>View technical skills</span>
            <span className="text-green-400">projects</span>{" "}
            <span>List recent projects</span>
            <span className="text-green-400">contact</span>{" "}
            <span>How to reach or hire me</span>
            <span className="text-green-400">resume</span>{" "}
            <span>Download Resume PDF</span>
            <span className="text-green-400">clear</span>{" "}
            <span>Clear the terminal</span>
            <span className="text-green-400">exit</span>{" "}
            <span>Close terminal</span>
          </div>
        );
      case "about":
        return `I'm ${PERSONAL_INFO.name}, a ${PERSONAL_INFO.title} (${PERSONAL_INFO.location} · ${PERSONAL_INFO.timezone}) with 4+ years experience specializing in MERN Stack (React.js, Next.js, Node.js, Express.js, Nest.js, MongoDB, PostgreSQL), Shopify ecosystem (Themes, Functions, Checkout Extensibility), and Laravel.`;
      case "services":
        return (
          <div className="flex flex-col gap-1.5">
            {FREELANCE_SERVICES.map((service, i) => (
              <a
                key={service.title}
                href="#services"
                onClick={() => setIsOpen(false)}
                className="text-blue-400 hover:underline"
              >
                {i + 1}. {service.title}
              </a>
            ))}
          </div>
        );
      case "experience":
        return (
          <div className="flex flex-col gap-2">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company + exp.role}>
                <p className="text-green-400 font-semibold">
                  {exp.role} @ {exp.company} ({exp.period})
                </p>
                <p className="text-white/70 text-xs">{exp.bullets[0]}</p>
              </div>
            ))}
          </div>
        );
      case "education":
        return (
          <div className="flex flex-col gap-1">
            {EDUCATION.map((edu) => (
              <div key={edu.degree}>
                <p className="text-green-400 font-semibold">{edu.degree}</p>
                <p className="text-white/70 text-xs">
                  {edu.school} · {edu.year}
                  {edu.cgpa ? ` · CGPA: ${edu.cgpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        );
      case "skills":
        return (
          <div>
            <p className="mb-1">CORE STACK:</p>
            <p>• React.js / Next.js / TypeScript</p>
            <p>• Node.js / Nest.js / Express.js</p>
            <p>• Shopify (Themes, Liquid, Polaris, Functions, Checkout Extensibility)</p>
            <p>• Laravel</p>
            <p>• MongoDB / PostgreSQL / MySQL</p>
          </div>
        );
      case "projects":
        return (
          <div className="flex flex-col gap-1">
            {PROJECTS.map((project, i) => (
              <a
                key={project.title}
                href="#projects"
                onClick={() => setIsOpen(false)}
                className="text-blue-400 hover:underline"
              >
                {i + 1}. {project.title}
                {project.category ? ` [${project.category}]` : ""}
              </a>
            ))}
          </div>
        );
      case "resume":
        return (
          <p>
            Resume PDF:{" "}
            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              className="text-blue-400 hover:underline"
            >
              Download {PERSONAL_INFO.resumeFileName}
            </a>
          </p>
        );
      case "contact": {
        const linkedInUrl =
          SOCIAL_LINKS.find((l) => l.label === "LinkedIn")?.href ?? "";
        const githubUrl =
          SOCIAL_LINKS.find((l) => l.label === "GitHub")?.href ?? "";
        return (
          <div>
            <p className="text-white/70 mb-1">
              {PERSONAL_INFO.availability} · {PERSONAL_INFO.timezone}
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-blue-400 hover:underline"
              >
                {PERSONAL_INFO.email}
              </a>
            </p>
            <p>
              Phone:{" "}
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="text-blue-400 hover:underline"
              >
                {PERSONAL_INFO.phone}
              </a>
            </p>
            {linkedInUrl && (
              <p>
                LinkedIn:{" "}
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  {linkedInUrl.replace("https://", "")}
                </a>
              </p>
            )}
            {githubUrl && (
              <p>
                GitHub:{" "}
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  {githubUrl.replace("https://", "")}
                </a>
              </p>
            )}
            <p>
              Fiverr:{" "}
              <a
                href={PERSONAL_INFO.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                {PERSONAL_INFO.fiverrUrl.replace("https://www.", "")}
              </a>
            </p>
          </div>
        );
      }
      default:
        return null;
    }
  };

  const processQuery = (inputText: string): React.ReactNode | null => {
    const lower = inputText.toLowerCase();

    if (lower.match(/^(hi|hello|hey|greetings)/)) {
      return `Hello! I'm ${PERSONAL_INFO.name}'s virtual assistant. How can I help you today?`;
    }

    if (lower.match(/(who|about|author|creator|developer)/)) {
      return getCommandResponse("about");
    }

    if (lower.match(/(service|freelance|build|shopify store)/)) {
      return getCommandResponse("services");
    }

    if (lower.match(/(experience|work|job|company|career)/)) {
      return getCommandResponse("experience");
    }

    if (lower.match(/(education|degree|college|university|gtu)/)) {
      return getCommandResponse("education");
    }

    if (lower.match(/(resume|cv|pdf)/)) {
      return getCommandResponse("resume");
    }

    if (lower.match(/(skill|stack|tech|language|framework)/)) {
      return getCommandResponse("skills");
    }

    if (lower.match(/(project|app|site|portfolio)/)) {
      return getCommandResponse("projects");
    }

    if (lower.match(/(contact|email|reach|hire|github|linkedin|fiverr|phone)/)) {
      return getCommandResponse("contact");
    }

    return null;
  };

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    setCommandHistory((prev) => [...prev, trimmedCmd]);
    setHistoryIndex(-1);

    const newHistory: CommandOutput[] = [
      ...history,
      {
        id: Date.now(),
        type: "command",
        content: `guest@portfolio:~$ ${cmd}`,
      },
    ];

    if (trimmedCmd.toLowerCase() === "clear") {
      setHistory([]);
      return;
    }
    if (trimmedCmd.toLowerCase() === "exit") {
      setIsOpen(false);
      return;
    }

    let response = getCommandResponse(trimmedCmd.toLowerCase());

    if (!response) {
      response = processQuery(trimmedCmd);
    }

    if (!response) {
      response = (
        <span className="text-red-400">
          Command not understood. Try asking "who are you?", "show skills", or
          type 'help'.
        </span>
      );
    }

    newHistory.push({
      id: Date.now() + 1,
      type: "response",
      content: response,
    });

    setHistory(newHistory);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      e.preventDefault();
      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex]);
    } else if (e.key === "ArrowDown") {
      if (historyIndex === -1) return;
      e.preventDefault();
      if (historyIndex >= commandHistory.length - 1) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === "Tab") {
      const prefix = input.trim().toLowerCase();
      if (!prefix) return;
      const matches = TERMINAL_COMMANDS.filter((c) => c.startsWith(prefix));
      if (matches.length === 1) {
        e.preventDefault();
        setInput(matches[0]);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 group">
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-black dark:bg-white text-white dark:text-black text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden sm:block">
          Ctrl + K
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="p-2.5 sm:p-3 bg-white dark:bg-zinc-900 border border-black dark:border-white/80 text-black dark:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.6)] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
          aria-label="Open Terminal"
        >
          <TerminalIcon className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-2 sm:p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        className={`bg-[#0c0c0c] border border-white/20 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] w-full transition-all duration-300 flex flex-col font-mono text-xs sm:text-sm md:text-base ${
          isMaximized ? "h-[95vh] w-[95vw]" : "max-w-2xl h-[80vh] max-h-[580px]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 border-b border-white/10 bg-[#1a1a1a]">
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
            <div
              className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 cursor-pointer"
              onClick={() => setIsMaximized(!isMaximized)}
            />
            <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 cursor-pointer" />
            <span className="ml-2 text-white/60 text-[10px] sm:text-xs truncate max-w-[140px] sm:max-w-none">
              guest@Dhiraj-portfolio:~
            </span>
          </div>
          <div className="flex items-center gap-3 text-white/40">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="hover:text-white"
              aria-label={isMaximized ? "Restore terminal size" : "Maximize terminal"}
            >
              {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:text-white"
              aria-label="Close terminal"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto p-3 sm:p-4 text-white/90 selection:bg-white/20 space-y-2"
          ref={scrollRef}
          onClick={handleTerminalClick}
        >
          {history.map((entry) => (
            <div key={entry.id} className="break-words">
              {entry.content}
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
            <span className="text-green-400 shrink-0 text-xs sm:text-sm">guest@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-white focus:ring-0 p-0 text-xs sm:text-sm"
              aria-label="Terminal command input"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
