import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, User, ChevronDown, BookOpen } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { subjects } from "@/lib/mock-data";

export function Navbar() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const onLanding = path === "/";
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="glass border-b border-white/10">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="grid h-8 w-8 place-items-center rounded-lg bg-hero-gradient glow-primary"
            >
              <Sparkles className="h-4 w-4 text-background" />
            </motion.div>
            <span className="text-base font-bold tracking-tight">
              HSC<span className="text-gradient">Hack</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            {!onLanding && (
              <>
                <Link
                  to="/dashboard"
                  className="rounded-full px-3 py-1.5 text-muted-foreground hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  Dashboard
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 rounded-full px-3 py-1.5 text-muted-foreground hover:text-foreground">
                      <BookOpen className="h-4 w-4" />
                      <span className="hidden sm:inline">Subjects</span>
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    {subjects.map((subject) => (
                      <DropdownMenuItem key={subject.slug} asChild>
                        <Link
                          to="/subjects/$subject"
                          params={{ subject: subject.slug }}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <span className="text-lg">{subject.emoji}</span>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{subject.name}</p>
                            <p className="text-[10px] text-muted-foreground">{subject.bnName}</p>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
            <button className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-foreground/80 hover:text-foreground">
              <User className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}