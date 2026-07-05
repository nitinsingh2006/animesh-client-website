"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Bell, Megaphone, CalendarCheck, AlertTriangle, Loader2 } from "lucide-react"

interface NotificationData {
  id: string
  title: string
  content: string
  category: string
  createdAt: string
}

const categoryIcons: Record<string, React.ReactNode> = {
  EXAM: <CalendarCheck size={18} className="text-roan-gold" />,
  FEE: <AlertTriangle size={18} className="text-red-400" />,
  EVENT: <Megaphone size={18} className="text-blue-400" />,
  HOLIDAY: <Bell size={18} className="text-purple-400" />,
  GENERAL: <Bell size={18} className="text-roan-slate" />,
}

const categoryColors: Record<string, string> = {
  EXAM: "text-roan-gold",
  FEE: "text-red-400",
  EVENT: "text-blue-400",
  HOLIDAY: "text-purple-400",
  GENERAL: "text-roan-slate",
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export default function StudentNotifications() {
  const [notifications, setNotifications] = useState<NotificationData[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState("")

  useEffect(() => {
    async function fetchNotifs() {
      setLoading(true)
      try {
        const url = category
          ? `/api/student/notifications?category=${category}`
          : "/api/student/notifications"
        const res = await fetch(url)
        if (res.ok) {
          const json = await res.json()
          setNotifications(json.notifications)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchNotifs()
  }, [category])

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Notifications</h1>
        <p className="text-roan-slate mt-1">Stay updated with the latest announcements.</p>
      </motion.div>

      <div className="flex gap-2 mt-6 mb-6 overflow-x-auto pb-2">
        {["", "EXAM", "FEE", "EVENT", "HOLIDAY", "GENERAL"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 text-xs rounded-full whitespace-nowrap transition-all ${
              category === cat
                ? "bg-roan-gold/10 text-roan-gold border border-roan-gold/20"
                : "bg-white/5 text-roan-slate border border-roan-border hover:text-roan-cream"
            }`}
          >
            {cat || "All"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={24} className="animate-spin text-roan-gold" />
        </div>
      ) : notifications.length === 0 ? (
        <div className="glass rounded-xl p-8 text-center">
          <Bell size={24} className="mx-auto text-roan-slate mb-2" />
          <p className="text-roan-slate">No notifications found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4 flex items-start gap-4"
            >
              <div className="mt-0.5">
                {categoryIcons[n.category] || <Bell size={18} className="text-roan-slate" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-roan-cream">{n.title}</span>
                  <span
                    className={`text-[10px] uppercase tracking-wider font-medium ${categoryColors[n.category] || "text-roan-slate"}`}
                  >
                    {n.category}
                  </span>
                  <span className="text-xs text-roan-slate ml-auto">{timeAgo(n.createdAt)}</span>
                </div>
                <p className="text-sm text-roan-slate mt-1">{n.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
