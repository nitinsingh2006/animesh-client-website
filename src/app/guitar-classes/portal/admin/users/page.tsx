"use client"

import { motion } from "framer-motion"
import { Search, Plus, Shield, UserCheck, User, UserCog } from "lucide-react"

const users = [
  { name: "Admin User", email: "admin@roan.com", role: "SUPER_ADMIN", status: "Active" },
  { name: "Ms. Komal Kriti", email: "institute@roan.com", role: "INSTITUTE", status: "Active" },
  { name: "Rohit Sharma", email: "university@roan.com", role: "UNIVERSITY", status: "Active" },
  { name: "Faculty Member", email: "faculty@roan.com", role: "FACULTY", status: "Active" },
  { name: "Arjun Mehta", email: "arjun@email.com", role: "STUDENT", status: "Active" },
]

const roleIcons: Record<string, React.ReactNode> = {
  SUPER_ADMIN: <Shield size={16} className="text-red-400" />,
  UNIVERSITY: <UserCog size={16} className="text-purple-400" />,
  INSTITUTE: <UserCheck size={16} className="text-blue-400" />,
  FACULTY: <User size={16} className="text-roan-gold" />,
  STUDENT: <User size={16} className="text-emerald-400" />,
}

export default function UserManagement() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-roan-cream">User Management</h1>
            <p className="text-roan-slate mt-1">Create, edit, and manage all users across portals.</p>
          </div>
          <button className="px-4 py-2.5 bg-roan-gold text-roan-navy font-medium rounded-xl hover:bg-roan-gold-light transition-all flex items-center gap-2">
            <Plus size={18} /> Add User
          </button>
        </div>
      </motion.div>

      <div className="flex gap-4 mt-8 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-roan-slate" />
          <input type="text" placeholder="Search users..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50" />
        </div>
        <select className="px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
          <option>All Roles</option>
          <option>SUPER_ADMIN</option>
          <option>UNIVERSITY</option>
          <option>INSTITUTE</option>
          <option>FACULTY</option>
          <option>STUDENT</option>
        </select>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["User", "Email", "Role", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-4 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <motion.tr
                  key={user.email}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-roan-border/50 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-roan-gold">{user.name.charAt(0)}</span>
                      </div>
                      <span className="text-sm text-roan-cream">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{user.email}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      {roleIcons[user.role]}
                      <span className="text-sm">{user.role}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">{user.status}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 text-xs text-roan-gold border border-roan-gold/20 rounded-lg hover:bg-roan-gold/10">Edit</button>
                      <button className="px-3 py-1.5 text-xs text-red-400 border border-red-400/20 rounded-lg hover:bg-red-400/10">Deactivate</button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
