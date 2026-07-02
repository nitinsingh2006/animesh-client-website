"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Upload, FileText, CheckCircle, XCircle, AlertCircle } from "lucide-react"

const documents = [
  { name: "ID Proof (Aadhaar)", status: "Verified", icon: CheckCircle, color: "text-emerald-400" },
  { name: "Photograph", status: "Pending", icon: AlertCircle, color: "text-amber-400" },
  { name: "Previous Certificates", status: "Not Uploaded", icon: XCircle, color: "text-roan-slate" },
  { name: "Address Proof", status: "Not Uploaded", icon: XCircle, color: "text-roan-slate" },
]

export default function Documents() {
  const [file, setFile] = useState<File | null>(null)

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Documents</h1>
        <p className="text-roan-slate mt-1">Upload and manage your documents.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-roan-cream mb-4">Upload Document</h3>
            <div className="border-2 border-dashed border-roan-border rounded-xl p-8 text-center hover:border-roan-gold/50 transition-colors cursor-pointer">
              <Upload size={32} className="mx-auto text-roan-slate mb-3" />
              <p className="text-sm text-roan-slate">Drag & drop or click to upload</p>
              <p className="text-xs text-roan-slate mt-1">PDF, JPG, PNG (Max 5MB)</p>
            </div>
            <select className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate mt-4 focus:outline-none focus:border-roan-gold/50">
              <option>Select Document Type</option>
              <option>ID Proof</option>
              <option>Photograph</option>
              <option>Certificate</option>
              <option>Other</option>
            </select>
            <button className="w-full mt-4 px-6 py-3 bg-roan-gold text-roan-navy font-medium rounded-xl hover:bg-roan-gold-light transition-all">
              Upload
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-roan-cream mb-4">Uploaded Documents</h3>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <FileText size={18} className="text-roan-gold" />
                  <div className="flex-1">
                    <div className="text-sm text-roan-cream">{doc.name}</div>
                    <div className={`text-xs flex items-center gap-1 mt-0.5 ${doc.color}`}>
                      <doc.icon size={12} />{doc.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
