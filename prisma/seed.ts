import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash("password123", 12)

  // Clean existing data
  await prisma.auditLog.deleteMany()
  await prisma.certificateApproval.deleteMany()
  await prisma.resultApproval.deleteMany()
  await prisma.universityApproval.deleteMany()
  await prisma.examModeRecommendation.deleteMany()
  await prisma.instituteRemark.deleteMany()
  await prisma.instituteVerification.deleteMany()
  await prisma.fee.deleteMany()
  await prisma.practicalEvaluation.deleteMany()
  await prisma.assessment.deleteMany()
  await prisma.attendance.deleteMany()
  await prisma.document.deleteMany()
  await prisma.certificate.deleteMany()
  await prisma.result.deleteMany()
  await prisma.exam.deleteMany()
  await prisma.examApplication.deleteMany()
  await prisma.examSetting.deleteMany()
  await prisma.enrollment.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.academicEvent.deleteMany()
  await prisma.subject.deleteMany()
  await prisma.semester.deleteMany()
  await prisma.course.deleteMany()
  await prisma.academicSession.deleteMany()
  await prisma.student.deleteMany()
  await prisma.faculty.deleteMany()
  await prisma.instituteProfile.deleteMany()
  await prisma.universityProfile.deleteMany()
  await prisma.session.deleteMany()
  await prisma.account.deleteMany()
  await prisma.verificationToken.deleteMany()
  await prisma.user.deleteMany()

  // Create users
  const adminUser = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@roan.com",
      password,
      role: "SUPER_ADMIN",
      phone: "+91 99999 00001",
    },
  })

  const instituteUser = await prisma.user.create({
    data: {
      name: "Ms. Komal Kriti",
      email: "institute@roan.com",
      password,
      role: "INSTITUTE",
      phone: "+91 99999 00002",
    },
  })

  await prisma.instituteProfile.create({
    data: {
      userId: instituteUser.id,
      instituteName: "ROAN Guitar Academy",
      code: "ROAN-INST-001",
    },
  })

  const universityUser = await prisma.user.create({
    data: {
      name: "Rohit Sharma",
      email: "university@roan.com",
      password,
      role: "UNIVERSITY",
      phone: "+91 99999 00003",
    },
  })

  await prisma.universityProfile.create({
    data: { userId: universityUser.id },
  })

  const facultyUser = await prisma.user.create({
    data: {
      name: "Faculty Member",
      email: "faculty@roan.com",
      password,
      role: "FACULTY",
      phone: "+91 99999 00004",
    },
  })

  await prisma.faculty.create({
    data: {
      userId: facultyUser.id,
      employeeId: "FAC-001",
      department: "Guitar",
      specializaion: "Advanced Guitar",
    },
  })

  const studentUser = await prisma.user.create({
    data: {
      name: "Arjun Mehta",
      email: "student@roan.com",
      password,
      role: "STUDENT",
      phone: "+91 98765 43210",
    },
  })

  await prisma.student.create({
    data: {
      userId: studentUser.id,
      enrollmentNo: "ROAN-GC-2026-0001",
      batch: "Batch A",
    },
  })

  // Academic Session
  const session = await prisma.academicSession.create({
    data: {
      name: "2026-27",
      startDate: new Date("2026-06-01"),
      endDate: new Date("2027-05-31"),
      isActive: true,
    },
  })

  // Courses
  const courses = [
    { name: "Advanced Guitar Mastery", code: "GC-ADV-001", level: "Advanced", duration: "12 Months", fee: 35000, genre: "General" },
    { name: "Intermediate Guitar", code: "GC-INT-001", level: "Intermediate", duration: "6 Months", fee: 20000, genre: "General" },
    { name: "Beginner Guitar", code: "GC-BEG-001", level: "Beginner", duration: "6 Months", fee: 15000, genre: "Acoustic" },
    { name: "Electric Guitar", code: "GC-ELC-001", level: "All Levels", duration: "6 Months", fee: 22000, genre: "Electric" },
  ]

  for (const course of courses) {
    await prisma.course.create({
      data: { ...course, academicSessionId: session.id },
    })
  }

  // Notifications
  const notifications = [
    { title: "Semester 1 Examination Schedule Released", content: "The examination schedule for Semester 1 has been released.", category: "EXAM", isPublic: true },
    { title: "Fee Payment Deadline Extended", content: "The deadline has been extended to 20th July.", category: "FEE", isPublic: true },
    { title: "Annual Concert Auditions", content: "Auditions for the annual concert will be held on 10th July.", category: "EVENT", isPublic: true },
  ]

  for (const notif of notifications) {
    await prisma.notification.create({ data: notif })
  }

  console.log("✅ Seed data created successfully!")
  console.log("")
  console.log("Demo Accounts:")
  console.log("  Super Admin: admin@roan.com / password123")
  console.log("  Institute:   institute@roan.com / password123")
  console.log("  University:  university@roan.com / password123")
  console.log("  Faculty:     faculty@roan.com / password123")
  console.log("  Student:     student@roan.com / password123")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
