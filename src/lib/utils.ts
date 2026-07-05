import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date))
}

export function generateEnrollmentNo(year: number, count: number) {
  return `RAR/GC/${year}/${String(count).padStart(4, "0")}`
}

export function generateCertificateId() {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 7).toUpperCase()
  return `ROAN-CERT-${timestamp}-${random}`
}

export function calculateGrade(percentage: number) {
  if (percentage >= 90) return { grade: "A+", points: 10 }
  if (percentage >= 80) return { grade: "A", points: 9 }
  if (percentage >= 70) return { grade: "B+", points: 8 }
  if (percentage >= 60) return { grade: "B", points: 7 }
  if (percentage >= 50) return { grade: "C+", points: 6 }
  if (percentage >= 40) return { grade: "C", points: 5 }
  return { grade: "F", points: 0 }
}

export function calculateSGPA(assessments: { marks: number; maxMarks: number; credits: number }[]) {
  if (assessments.length === 0) return 0
  let totalPoints = 0
  let totalCredits = 0
  for (const a of assessments) {
    const pct = (a.marks / a.maxMarks) * 100
    const { points } = calculateGrade(pct)
    totalPoints += points * a.credits
    totalCredits += a.credits
  }
  return totalCredits > 0 ? totalPoints / totalCredits : 0
}
