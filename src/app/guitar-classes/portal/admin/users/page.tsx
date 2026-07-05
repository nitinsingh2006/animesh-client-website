"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Search, Shield, UserCheck, User, UserCog, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface UserData {
  id: string
  name: string | null
  email: string
  role: string
  isActive: boolean
  phone: string | null
}

const roleIcons: Record<string, React.ReactNode> = {
  SUPER_ADMIN: <Shield size={16} className="text-red-400" />,
  UNIVERSITY: <UserCog size={16} className="text-purple-400" />,
  INSTITUTE: <UserCheck size={16} className="text-blue-400" />,
  FACULTY: <User size={16} className="text-roan-gold" />,
  STUDENT: <User size={16} className="text-emerald-400" />,
}

export default function UserManagement() {
  const [users, setUsers] = useState<UserData[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("")

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/api/admin/users")
        if (res.ok) {
          const json = await res.json()
          setUsers(json.users)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  async function toggleUserStatus(id: string, currentActive: boolean) {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentActive }),
      })

      if (!res.ok) throw new Error("Failed")

      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, isActive: !currentActive } : u)))
      toast.success(`User ${currentActive ? "deactivated" : "activated"} successfully`)
    } catch {
      toast.error("Failed to update user")
    }
  }

  const filtered = users.filter((u) => {
    const matchesSearch =
      !search ||
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    const matchesRole = !roleFilter || u.role === roleFilter
    return matchesSearch && matchesRole
  })

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-roan-cream">User Management</h1>
            <p className="text-roan-slate mt-1">
              Create, edit, and manage all users across portals.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="flex gap-4 mt-8 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-roan-slate" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50"
        >
          <option value="">All Roles</option>
          <option value="SUPER_ADMIN">SUPER_ADMIN</option>
          <option value="UNIVERSITY">UNIVERSITY</option>
          <option value="INSTITUTE">INSTITUTE</option>
          <option value="FACULTY">FACULTY</option>
          <option value="STUDENT">STUDENT</option>
        </select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={24} className="animate-spin text-roan-gold" />
        </div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-roan-border">
                  {["User", "Email", "Role", "Status", "Actions"].map((h) => (
                    <th
                      key={h}
                      className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-4 py-4"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-roan-border/50 last:border-0 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center">
                          <span className="text-xs font-bold text-roan-gold">
                            {user.name?.charAt(0) || "?"}
                          </span>
                        </div>
                        <span className="text-sm text-roan-cream">{user.name || "N/A"}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-roan-slate">{user.email}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        {roleIcons[user.role] || <User size={16} className="text-roan-slate" />}
                        <span className="text-sm">{user.role}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`text-sm px-3 py-1 rounded-full ${
                          user.isActive
                            ? "text-emerald-400 bg-emerald-400/10"
                            : "text-red-400 bg-red-400/10"
                        }`}
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => toggleUserStatus(user.id, user.isActive)}
                        className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                          user.isActive
                            ? "text-red-400 border-red-400/20 hover:bg-red-400/10"
                            : "text-emerald-400 border-emerald-400/20 hover:bg-emerald-400/10"
                        }`}
                      >
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="p-8 text-center text-roan-slate">No users found.</div>
          )}
        </div>
      )}
    </div>
  )
}
