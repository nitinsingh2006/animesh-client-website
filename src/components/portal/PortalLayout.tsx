"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard, UserCircle, BookOpen, FileText, FolderUp, 
  ClipboardCheck, Download, Award, Bell, Menu, X, LogOut,
  Users, CheckSquare, CalendarCheck, DollarSign, Settings,
  Shield, BarChart3, Activity, RefreshCw, ChevronLeft,
  GraduationCap, FileSpreadsheet, PenTool, ListChecks,
  Files, UserCheck, University, ThumbsUp
} from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  roles: string[]
}

export const portalNavItems: NavItem[] = [
  { label: "Dashboard", href: "/guitar-classes/portal/student", icon: <LayoutDashboard size={18} />, roles: ["STUDENT", "FACULTY", "INSTITUTE", "UNIVERSITY", "SUPER_ADMIN"] },
  { label: "My Profile", href: "/guitar-classes/portal/student/profile", icon: <UserCircle size={18} />, roles: ["STUDENT"] },
  { label: "Course Registration", href: "/guitar-classes/portal/student/courses", icon: <BookOpen size={18} />, roles: ["STUDENT"] },
  { label: "Exam Forms", href: "/guitar-classes/portal/student/exams", icon: <FileText size={18} />, roles: ["STUDENT"] },
  { label: "Documents", href: "/guitar-classes/portal/student/documents", icon: <FolderUp size={18} />, roles: ["STUDENT"] },
  { label: "Exam Status", href: "/guitar-classes/portal/student/status", icon: <ClipboardCheck size={18} />, roles: ["STUDENT"] },
  { label: "Admit Card", href: "/guitar-classes/portal/student/admit", icon: <Download size={18} />, roles: ["STUDENT"] },
  { label: "Results", href: "/guitar-classes/portal/student/results", icon: <Award size={18} />, roles: ["STUDENT"] },
  { label: "Certificates", href: "/guitar-classes/portal/student/certificates", icon: <GraduationCap size={18} />, roles: ["STUDENT"] },
  { label: "Notifications", href: "/guitar-classes/portal/student/notifications", icon: <Bell size={18} />, roles: ["STUDENT", "FACULTY", "INSTITUTE", "UNIVERSITY", "SUPER_ADMIN"] },
  { label: "Student List", href: "/guitar-classes/portal/faculty/students", icon: <Users size={18} />, roles: ["FACULTY"] },
  { label: "Assessments", href: "/guitar-classes/portal/faculty/assessments", icon: <PenTool size={18} />, roles: ["FACULTY"] },
  { label: "Attendance", href: "/guitar-classes/portal/faculty/attendance", icon: <CalendarCheck size={18} />, roles: ["FACULTY", "INSTITUTE"] },
  { label: "Practical Eval", href: "/guitar-classes/portal/faculty/practical", icon: <ListChecks size={18} />, roles: ["FACULTY"] },
  { label: "Reports", href: "/guitar-classes/portal/faculty/reports", icon: <FileSpreadsheet size={18} />, roles: ["FACULTY", "SUPER_ADMIN"] },
  { label: "Verify Students", href: "/guitar-classes/portal/institute/verify", icon: <UserCheck size={18} />, roles: ["INSTITUTE"] },
  { label: "Verify Fees", href: "/guitar-classes/portal/institute/fees", icon: <DollarSign size={18} />, roles: ["INSTITUTE"] },
  { label: "Exam Mode", href: "/guitar-classes/portal/institute/exam-mode", icon: <Settings size={18} />, roles: ["INSTITUTE"] },
  { label: "Forward to Univ", href: "/guitar-classes/portal/institute/forward", icon: <University size={18} />, roles: ["INSTITUTE"] },
  { label: "Review Apps", href: "/guitar-classes/portal/university/review", icon: <Files size={18} />, roles: ["UNIVERSITY"] },
  { label: "Approve Results", href: "/guitar-classes/portal/university/results", icon: <ThumbsUp size={18} />, roles: ["UNIVERSITY"] },
  { label: "User Management", href: "/guitar-classes/portal/admin/users", icon: <Shield size={18} />, roles: ["SUPER_ADMIN"] },
  { label: "Analytics", href: "/guitar-classes/portal/admin/analytics", icon: <BarChart3 size={18} />, roles: ["SUPER_ADMIN"] },
  { label: "Audit Logs", href: "/guitar-classes/portal/admin/audit", icon: <Activity size={18} />, roles: ["SUPER_ADMIN"] },
  { label: "Backups", href: "/guitar-classes/portal/admin/backups", icon: <RefreshCw size={18} />, roles: ["SUPER_ADMIN"] },
]

const roleLabels: Record<string, string> = {
  STUDENT: "Student Portal",
  FACULTY: "Faculty Portal",
  INSTITUTE: "Institute Portal",
  UNIVERSITY: "University Portal",
  SUPER_ADMIN: "Super Admin",
}

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const role = (session?.user as any)?.role || "STUDENT"

  const filteredNav = portalNavItems.filter((item) => item.roles.includes(role))

  return (
    <div className="min-h-screen bg-roan-navy flex">
      {/* Mobile overlay */}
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

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-72 bg-roan-charcoal border-r border-roan-border overflow-y-auto",
          "lg:translate-x-0 transition-transform duration-300"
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
        </div>

        <nav className="p-3 space-y-1">
          {filteredNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all",
                pathname === item.href
                  ? "bg-roan-gold/10 text-roan-gold border border-roan-gold/20"
                  : "text-roan-slate hover:text-roan-cream hover:bg-white/5"
              )}
            >
              {item.icon}
              {item.label}
            </Link>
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
      </motion.aside>

      {/* Main content */}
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
              <Link href="/" className="text-xs text-roan-slate hover:text-roan-gold transition-colors">
                Main Site
              </Link>
              <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center">
                <span className="text-xs font-bold text-roan-gold">
                  {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
