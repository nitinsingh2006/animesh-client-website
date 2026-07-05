"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import { AnimatePresence, motion } from "framer-motion"
import {
  LayoutDashboard,
  UserCircle,
  BookOpen,
  FileText,
  FolderUp,
  ClipboardCheck,
  Download,
  Award,
  Bell,
  Menu,
  X,
  LogOut,
  Users,
  CalendarCheck,
  DollarSign,
  Settings,
  Shield,
  BarChart3,
  Activity,
  RefreshCw,
  GraduationCap,
  FileSpreadsheet,
  PenTool,
  ListChecks,
  Files,
  UserCheck,
  University,
  ThumbsUp,
  BookMarked,
  StickyNote,
  ScrollText,
  ClipboardList,
  Clock3,
  MessageSquare,
  CreditCard,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { getRoleHome } from "@/lib/roles"

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  roles: string[]
  group?: string
}

export const portalNavItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/guitar-classes/portal/student",
    icon: <LayoutDashboard size={18} />,
    roles: ["STUDENT", "FACULTY", "INSTITUTE", "UNIVERSITY", "SUPER_ADMIN"],
    group: "Overview",
  },
  {
    label: "Attendance",
    href: "/guitar-classes/portal/student/attendance",
    icon: <CalendarCheck size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "Marks",
    href: "/guitar-classes/portal/student/marks",
    icon: <BookMarked size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "Tests",
    href: "/guitar-classes/portal/student/tests",
    icon: <StickyNote size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "Academic Record",
    href: "/guitar-classes/portal/student/record",
    icon: <ScrollText size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "Assignments",
    href: "/guitar-classes/portal/student/assignments",
    icon: <ClipboardList size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "Timetable",
    href: "/guitar-classes/portal/student/timetable",
    icon: <Clock3 size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "My Profile",
    href: "/guitar-classes/portal/student/profile",
    icon: <UserCircle size={18} />,
    roles: ["STUDENT"],
    group: "Account",
  },
  {
    label: "Course Registration",
    href: "/guitar-classes/portal/student/courses",
    icon: <BookOpen size={18} />,
    roles: ["STUDENT"],
    group: "Academic",
  },
  {
    label: "Exam Forms",
    href: "/guitar-classes/portal/student/exams",
    icon: <FileText size={18} />,
    roles: ["STUDENT"],
    group: "Examination",
  },
  {
    label: "Exam Status",
    href: "/guitar-classes/portal/student/status",
    icon: <ClipboardCheck size={18} />,
    roles: ["STUDENT"],
    group: "Examination",
  },
  {
    label: "Admit Card",
    href: "/guitar-classes/portal/student/admit",
    icon: <Download size={18} />,
    roles: ["STUDENT"],
    group: "Examination",
  },
  {
    label: "Results",
    href: "/guitar-classes/portal/student/results",
    icon: <Award size={18} />,
    roles: ["STUDENT"],
    group: "Examination",
  },
  {
    label: "Documents",
    href: "/guitar-classes/portal/student/documents",
    icon: <FolderUp size={18} />,
    roles: ["STUDENT"],
    group: "Account",
  },
  {
    label: "Certificates",
    href: "/guitar-classes/portal/student/certificates",
    icon: <GraduationCap size={18} />,
    roles: ["STUDENT"],
    group: "Account",
  },
  {
    label: "Fees",
    href: "/guitar-classes/portal/student/fees",
    icon: <CreditCard size={18} />,
    roles: ["STUDENT"],
    group: "Account",
  },
  {
    label: "Leave Requests",
    href: "/guitar-classes/portal/student/leave",
    icon: <CalendarCheck size={18} />,
    roles: ["STUDENT"],
    group: "Account",
  },
  {
    label: "Complaints",
    href: "/guitar-classes/portal/student/complaints",
    icon: <MessageSquare size={18} />,
    roles: ["STUDENT"],
    group: "Account",
  },
  {
    label: "Notifications",
    href: "/guitar-classes/portal/student/notifications",
    icon: <Bell size={18} />,
    roles: ["STUDENT", "FACULTY", "INSTITUTE", "UNIVERSITY", "SUPER_ADMIN"],
    group: "Overview",
  },
  {
    label: "Student List",
    href: "/guitar-classes/portal/faculty/students",
    icon: <Users size={18} />,
    roles: ["FACULTY"],
    group: "Management",
  },
  {
    label: "Assessments",
    href: "/guitar-classes/portal/faculty/assessments",
    icon: <PenTool size={18} />,
    roles: ["FACULTY"],
    group: "Management",
  },
  {
    label: "Attendance",
    href: "/guitar-classes/portal/faculty/attendance",
    icon: <CalendarCheck size={18} />,
    roles: ["FACULTY", "INSTITUTE"],
    group: "Management",
  },
  {
    label: "Practical Eval",
    href: "/guitar-classes/portal/faculty/practical",
    icon: <ListChecks size={18} />,
    roles: ["FACULTY"],
    group: "Management",
  },
  {
    label: "Reports",
    href: "/guitar-classes/portal/faculty/reports",
    icon: <FileSpreadsheet size={18} />,
    roles: ["FACULTY", "SUPER_ADMIN"],
    group: "Management",
  },
  {
    label: "Verify Students",
    href: "/guitar-classes/portal/institute/verify",
    icon: <UserCheck size={18} />,
    roles: ["INSTITUTE"],
    group: "Institute",
  },
  {
    label: "Verify Fees",
    href: "/guitar-classes/portal/institute/fees",
    icon: <DollarSign size={18} />,
    roles: ["INSTITUTE"],
    group: "Institute",
  },
  {
    label: "Exam Mode",
    href: "/guitar-classes/portal/institute/exam-mode",
    icon: <Settings size={18} />,
    roles: ["INSTITUTE"],
    group: "Institute",
  },
  {
    label: "Forward to Univ",
    href: "/guitar-classes/portal/institute/forward",
    icon: <University size={18} />,
    roles: ["INSTITUTE"],
    group: "Institute",
  },
  {
    label: "Review Apps",
    href: "/guitar-classes/portal/university/review",
    icon: <Files size={18} />,
    roles: ["UNIVERSITY"],
    group: "University",
  },
  {
    label: "Approve Results",
    href: "/guitar-classes/portal/university/results",
    icon: <ThumbsUp size={18} />,
    roles: ["UNIVERSITY"],
    group: "University",
  },
  {
    label: "User Management",
    href: "/guitar-classes/portal/admin/users",
    icon: <Shield size={18} />,
    roles: ["SUPER_ADMIN"],
    group: "Admin",
  },
  {
    label: "Analytics",
    href: "/guitar-classes/portal/admin/analytics",
    icon: <BarChart3 size={18} />,
    roles: ["SUPER_ADMIN"],
    group: "Admin",
  },
  {
    label: "Audit Logs",
    href: "/guitar-classes/portal/admin/audit",
    icon: <Activity size={18} />,
    roles: ["SUPER_ADMIN"],
    group: "Admin",
  },
  {
    label: "Backups",
    href: "/guitar-classes/portal/admin/backups",
    icon: <RefreshCw size={18} />,
    roles: ["SUPER_ADMIN"],
    group: "Admin",
  },
]

const roleLabels: Record<string, string> = {
  STUDENT: "Student Portal",
  FACULTY: "Faculty Portal",
  INSTITUTE: "Institute Portal",
  UNIVERSITY: "University Portal",
  SUPER_ADMIN: "Super Admin",
}

const groupOrder = [
  "Overview",
  "Academic",
  "Examination",
  "Account",
  "Management",
  "Institute",
  "University",
  "Admin",
]

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifCount, setNotifCount] = useState(0)

  const role = session?.user?.role

  useEffect(() => {
    async function fetchNotifCount() {
      try {
        const res = await fetch("/api/student/notifications")
        const data = await res.json()
        if (data.notifications) setNotifCount(data.notifications.length)
      } catch {}
    }
    if (status === "authenticated") fetchNotifCount()
  }, [status])

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-roan-navy p-6" aria-busy="true">
        <div className="h-12 w-64 animate-pulse rounded bg-white/5" />
        <div className="mt-8 h-72 animate-pulse rounded-lg bg-white/5" />
      </div>
    )
  }

  if (!role) return null

  const filteredNav = portalNavItems
    .filter((item) => item.roles.includes(role))
    .map((item) => (item.label === "Dashboard" ? { ...item, href: getRoleHome(role) } : item))

  const groupedNav = groupOrder.reduce(
    (acc, group) => {
      const items = filteredNav.filter((item) => item.group === group)
      if (items.length > 0) acc[group] = items
      return acc
    },
    {} as Record<string, NavItem[]>,
  )

  const isActive = (href: string) => {
    if (href === "/guitar-classes/portal/student") {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-roan-navy flex">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-72 bg-roan-charcoal border-r border-roan-border overflow-y-auto",
          "lg:translate-x-0 transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="p-4 border-b border-roan-border">
          <Link href="/guitar-classes" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center">
              <span className="text-roan-navy font-bold text-xs">R</span>
            </div>
            <div>
              <div className="text-sm font-display font-bold text-roan-cream">ROAN</div>
              <div className="text-xs text-roan-slate">{roleLabels[role] || "Portal"}</div>
            </div>
          </Link>
          {session?.user && (
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-roan-border/50">
              <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center flex-shrink-0">
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt=""
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-bold text-roan-gold">
                    {session.user.name?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="text-sm text-roan-cream truncate">{session.user.name}</div>
                <div className="text-xs text-roan-slate truncate">{session.user.email}</div>
              </div>
            </div>
          )}
        </div>

        <nav className="p-3 space-y-4">
          {Object.entries(groupedNav).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs font-medium text-roan-slate uppercase tracking-wider px-3 mb-1">
                {group}
              </div>
              <div className="space-y-0.5">
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all",
                      isActive(item.href)
                        ? "bg-roan-gold/10 text-roan-gold border border-roan-gold/20"
                        : "text-roan-slate hover:text-roan-cream hover:bg-white/5",
                    )}
                  >
                    {item.icon}
                    <span className="flex-1">{item.label}</span>
                    {item.label === "Notifications" && notifCount > 0 && (
                      <span className="px-1.5 py-0.5 text-xs bg-roan-gold text-roan-navy rounded-full font-medium">
                        {notifCount}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-roan-border mt-4">
          <button
            onClick={() => signOut({ callbackUrl: "/guitar-classes/login" })}
            className="flex items-center gap-3 px-3 py-2.5 text-sm text-roan-slate hover:text-red-400 rounded-lg hover:bg-red-500/5 w-full transition-all"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 glass border-b border-roan-border">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-roan-slate hover:text-roan-cream"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex items-center gap-3 ml-auto">
              <Link
                href="/"
                className="text-xs text-roan-slate hover:text-roan-gold transition-colors"
              >
                Main Site
              </Link>
              <div className="relative">
                <Link href="/guitar-classes/portal/student/notifications">
                  <Bell
                    size={18}
                    className="text-roan-slate hover:text-roan-gold transition-colors"
                  />
                </Link>
                {notifCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 text-[10px] bg-roan-gold text-roan-navy rounded-full font-medium leading-none">
                    {notifCount}
                  </span>
                )}
              </div>
              <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center">
                {session?.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt=""
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-bold text-roan-gold">
                    {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
