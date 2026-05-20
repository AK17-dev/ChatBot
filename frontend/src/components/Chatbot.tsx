import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, User } from "lucide-react";

type MessageRole = "user" | "assistant";

interface Message {
  id: string;
  role: MessageRole;
  text: string;
}

const welcomeMessage: Message = {
  id: crypto.randomUUID(),
  role: "assistant",
  text: "Hello! I am the CSCI372 NLP chatbot created by Abdelkader Khanji and Abdallah Laalaa. Ask me anything about the course, Professor Mouhamad Saade, or the university and more things...",
};

function createMessage(role: MessageRole, text: string): Message {
  return {
    id: crypto.randomUUID(),
    role,
    text,
  };
}

function getDemoReply(message: string): string {
  const text = message.toLowerCase();

  if (text.includes("professor") || text.includes("mouhamad")) {
    return "Your professor for this course is Mouhamad Saade.";
  }

  if (
    text.includes("course") ||
    text.includes("csci372") ||
    text.includes("nlp")
  ) {
    return "The course is NLP, and the course code is CSCI372.";
  }

  if (text.includes("university") || text.includes("liu")) {
    return "This chatbot project is for Lebanese International University (LIU).";
  }

  if (
    text.includes("created") ||
    text.includes("creator") ||
    text.includes("made")
  ) {
    return "I was created by Abdelkader Khanji and Abdallah Laalaa.";
  }

  if (text.includes("project")) {
    return "This is a simple chatbot UI for your CSCI372 NLP project. It shows user input and chatbot output.";
  }

  if (
    text.includes("help") ||
    text.includes("what can you do") ||
    text.includes("what can i ask") ||
    text.includes("questions can you answer")
  ) {
    return "You can ask me about CSCI372, NLP, Professor Mouhamad Saade, LIU, the project creators, or how this chatbot is built.";
  }

  if (
    text.includes("thank") ||
    text.includes("thanks") ||
    text.includes("appreciate")
  ) {
    return "You're welcome. I'm happy to help.";
  }

  if (
    text.includes("technologies") ||
    text.includes("tools") ||
    text.includes("tech stack") ||
    text.includes("rasa") ||
    text.includes("nltk") ||
    text.includes("chatterbot")
  ) {
    return "This project uses Python, Rasa, NLTK, ChatterBot, Clean Architecture, and the Strategy Pattern.";
  }

  if (
    text.includes("clean architecture") ||
    text.includes("organized") ||
    text.includes("architecture")
  ) {
    return "Clean Architecture keeps the chatbot organized by separating controllers, strategies, data, and external tools.";
  }

  if (
    text.includes("strategy pattern") ||
    text.includes("choose a strategy") ||
    text.includes("chatbot strategies")
  ) {
    return "The Strategy Pattern lets the chatbot switch between different response methods, such as FAQ rules, Rasa, NLTK preprocessing, and ChatterBot.";
  }

  if (
    text.includes("how are you") ||
    text.includes("what's up") ||
    text.includes("doing well")
  ) {
    return "I'm doing well and ready to help you with CSCI372.";
  }

  if (
    text.includes("joke") ||
    text.includes("make me laugh") ||
    text.includes("funny") ||
    text.includes("hilarious")
  ) {
    return "Why did the chatbot pass the NLP course? Because it had great intent!";
  }

  if (
    text.includes("weather") ||
    text.includes("raining") ||
    text.includes("hot") ||
    text.includes("umbrella") ||
    text.includes("forecast")
  ) {
    return "I can't check live weather yet, but I can still show the chatbot input and output design.";
  }

  if (
    text.includes("stupid") ||
    text.includes("terrible") ||
    text.includes("you suck") ||
    text.includes("useless") ||
    text.includes("dumb")
  ) {
    return "I understand you're frustrated. I'm here to help if you want to ask another question.";
  }

  if (
    text.includes("time") ||
    text.includes("current time") ||
    text.includes("have the time")
  ) {
    return new Intl.DateTimeFormat([], {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  }

  return "This is a demo UI reply. Later, you can connect this box to your Python chatbot backend if you want real responses.";
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      createMessage("user", trimmedInput),
    ]);
    setInput("");
    setIsLoading(true);

    window.setTimeout(() => {
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage("assistant", getDemoReply(trimmedInput)),
      ]);
      setIsLoading(false);
    }, 500);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fb] px-4 py-6 text-slate-950 sm:px-6">
      <section className="mx-auto flex h-[calc(100vh-3rem)] max-h-[820px] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
        <header className="flex items-center gap-3 border-b border-slate-200 bg-slate-950 px-4 py-4 text-white sm:px-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500">
            <Bot aria-hidden="true" size={24} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold sm:text-lg">
              CSCI372 NLP Chatbot
            </h1>
            <p className="truncate text-xs text-slate-300 sm:text-sm">
              Simple input and output preview
            </p>
          </div>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-3 py-5 sm:px-5">
          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <motion.article
                  key={message.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className={`flex items-end gap-2 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-white shadow-sm">
                      <Bot aria-hidden="true" size={18} />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:max-w-[72%] ${
                      isUser
                        ? "rounded-br-md bg-slate-950 text-white"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {message.text}
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-800 text-white shadow-sm">
                      <User aria-hidden="true" size={18} />
                    </div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex items-end gap-2"
              aria-label="Assistant is typing"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-white shadow-sm">
                <Bot aria-hidden="true" size={18} />
              </div>
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
              </div>
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-t border-slate-200 bg-white p-3 sm:p-4"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            disabled={isLoading}
            placeholder="Ask about CSCI372, Professor Mouhamad Saade, or LIU..."
            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 disabled:cursor-not-allowed disabled:bg-slate-100"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500 text-white shadow-sm transition hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label="Send message"
          >
            <Send aria-hidden="true" size={20} />
          </button>
        </form>
      </section>
    </main>
  );
}
