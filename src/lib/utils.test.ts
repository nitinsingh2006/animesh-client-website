import assert from "node:assert/strict"
import test from "node:test"
import {
  cn,
  formatDate,
  generateEnrollmentNo,
  generateCertificateId,
  calculateGrade,
  calculateSGPA,
} from "./utils"

test("cn merges class names correctly", () => {
  assert.equal(cn("px-4", "py-2"), "px-4 py-2")
  assert.equal(cn("px-4", false && "hidden"), "px-4")
  assert.equal(cn("", "py-2"), "py-2")
})

test("formatDate formats Indian locale", () => {
  const date = new Date("2026-06-15")
  const result = formatDate(date)
  assert.ok(result.includes("June"))
  assert.ok(result.includes("15"))
  assert.ok(result.includes("2026"))
})

test("formatDate accepts string input", () => {
  const result = formatDate("2026-01-01")
  assert.ok(result.includes("January"))
  assert.ok(result.includes("1"))
})

test("generateEnrollmentNo formats correctly", () => {
  assert.equal(generateEnrollmentNo(2026, 1), "RAR/GC/2026/0001")
  assert.equal(generateEnrollmentNo(2026, 100), "RAR/GC/2026/0100")
  assert.equal(generateEnrollmentNo(2027, 9999), "RAR/GC/2027/9999")
})

test("generateCertificateId returns correct format", () => {
  const id = generateCertificateId()
  assert.ok(id.startsWith("ROAN-CERT-"))
  assert.equal(id.split("-").length, 4)
})

test("calculateGrade returns correct grades", () => {
  assert.deepEqual(calculateGrade(95), { grade: "A+", points: 10 })
  assert.deepEqual(calculateGrade(85), { grade: "A", points: 9 })
  assert.deepEqual(calculateGrade(75), { grade: "B+", points: 8 })
  assert.deepEqual(calculateGrade(65), { grade: "B", points: 7 })
  assert.deepEqual(calculateGrade(55), { grade: "C+", points: 6 })
  assert.deepEqual(calculateGrade(45), { grade: "C", points: 5 })
  assert.deepEqual(calculateGrade(35), { grade: "F", points: 0 })
  assert.deepEqual(calculateGrade(0), { grade: "F", points: 0 })
})

test("calculateSGPA computes weighted GPA", () => {
  const assessments = [
    { marks: 90, maxMarks: 100, credits: 4 },
    { marks: 80, maxMarks: 100, credits: 3 },
  ]
  const sgpa = calculateSGPA(assessments)
  assert.ok(sgpa > 0)
  assert.equal(typeof sgpa, "number")
})

test("calculateSGPA returns 0 for empty array", () => {
  assert.equal(calculateSGPA([]), 0)
})
