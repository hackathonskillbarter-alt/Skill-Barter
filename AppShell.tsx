import { Link, useRouterState } from "@tanstack/react-router";
import {
  Award,
  Bell,
  Bot,
  Building2,
  Calendar,
  Compass,
  GraduationCap,
  Home,
  LayoutGrid,
  MessageCircle,
  Moon,
  Pencil,
  Repeat,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  User,
  Users,
  Video,
  BadgeCheck,
  Briefcase,
  MessagesSquare,
  CalendarDays,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/app-state";
import { currentUser } from "@/data/demo";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/matches", label: "AI Matches", icon: Sparkles },
  { to: "/messages", label: "Messages", icon: MessageCircle },
  { to: "/profile", label: "Profile", icon: User },
] as const;

const MORE = [
  { to: "/exchange", label: "Skill Exchange", icon: Repeat },
  { to: "/sessions", label: "Learning Sessions", icon: Video },
  { to: "/rewards", label: "Rewards & Streaks", icon: Award },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/calendar", label: "Calendar", icon: Calendar },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/verify", label: "Skill Verification", icon: BadgeCheck },
  { to: "/campus", label: "Campus Communities", icon: GraduationCap },
  { to: "/hackathons", label: "Hackathon Teams", icon: Users },
  { to: "/internships", label: "Internships", icon: Briefcase },
  { to: "/events", label: "Events", icon: CalendarDays },
  { to: "/forums", label: "Discussion Forums", icon: MessagesSquare },
  { to: "/assistant", label: "AI Assistant", icon: Bot },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/admin", label: "Admin Panel", icon: Shield },
  { to: "/onboarding", label: "Onboarding Tour", icon: Building2 },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { theme, toggleTheme, role, setRole, editMode, setEditMode } = useApp();
  const [menu, setMenu] = useState(false);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3">
        Skip to content
      </a>
      <div className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link to="/profile" className="shrink-0" aria-label="Your profile">
            <img
              src={currentUser.avatar}
              alt=""
              className="size-10 rounded-2xl border border-border bg-card object-cover"
            />
          </Link>
          <div className="hidden min-w-0 flex-1 sm:block">
            <p className="truncate text-[11px] font-medium text-muted-foreground">
              Skill Barter · {role === "learner" ? "Learner mode" : "Teacher mode"}
            </p>
            <p className="truncate text-sm font-semibold">{currentUser.name}</p>
          </div>

          <div
            className="flex rounded-full bg-muted p-0.5"
            role="group"
            aria-label="Switch role"
          >
            {(["learner", "teacher"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                aria-pressed={role === r}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition",
                  role === r
                    ? r === "learner"
                      ? "gradient-learn text-learn-foreground shadow-soft"
                      : "gradient-teach text-teach-foreground shadow-soft"
                    : "text-muted-foreground",
                )}
              >
                {r === "learner" ? "Learn" : "Teach"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setEditMode(!editMode)}
            aria-pressed={editMode}
            aria-label="Toggle edit mode"
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-xl border border-border transition",
              editMode ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground",
            )}
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Link
            to="/notifications"
            aria-label="Notifications"
            className="relative inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground"
          >
            <Bell className="size-4" />
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive" />
          </Link>
        </div>
        {editMode ? (
          <p className="bg-primary/10 px-4 py-1.5 text-center text-[11px] font-medium text-primary">
            Edit Mode is on — tap any pencil to change text, then Save or Cancel.
          </p>
        ) : null}
      </div>

      <main id="main" className="flex-1 px-4 pb-28 pt-5">
        {children}
      </main>

      {menu ? (
        <div className="fixed inset-0 z-50 flex items-end bg-foreground/40 backdrop-blur-sm">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0"
            onClick={() => setMenu(false)}
          />
          <div className="relative z-10 max-h-[78vh] w-full overflow-y-auto rounded-t-3xl border-t border-border bg-card p-5 pb-8 shadow-float">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">All of Skill Barter</h2>
              <button
                type="button"
                onClick={() => setMenu(false)}
                aria-label="Close"
                className="inline-flex size-9 items-center justify-center rounded-xl bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {MORE.map((m) => (
                <Link
                  key={m.to}
                  to={m.to}
                  onClick={() => setMenu(false)}
                  className="flex items-center gap-2.5 rounded-2xl border border-border bg-background/60 p-3 text-xs font-medium transition hover:border-primary/40 hover:shadow-soft"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <m.icon className="size-4" />
                  </span>
                  <span className="leading-tight">{m.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-lg px-3 pb-3"
      >
        <div className="glass-card flex items-center justify-between rounded-3xl px-2 py-2 shadow-float">
          {NAV.map((n) => {
            const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-2xl px-0.5 py-1.5 text-[9px] font-medium transition",
                  active ? "text-primary" : "text-muted-foreground",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-xl transition",
                    active && "gradient-brand text-primary-foreground shadow-soft",
                  )}
                >
                  <n.icon className="size-4" />
                </span>
                {n.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMenu(true)}
            aria-label="More sections"
            className="flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-2xl px-0.5 py-1.5 text-[9px] font-medium text-muted-foreground"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-xl">
              <LayoutGrid className="size-4" />
            </span>
            More
          </button>
        </div>
      </nav>
    </div>
  );
}
