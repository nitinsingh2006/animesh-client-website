import "dotenv/config"
import { PrismaClient } from "../src/generated/prisma/client/client"
import { PrismaPg } from "@prisma/adapter-pg"
import bcrypt from "bcryptjs"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  const password = await bcrypt.hash("password123", 12)

  await prisma.notificationRead.deleteMany()
  await prisma.assignmentSubmission.deleteMany()
  await prisma.assignment.deleteMany()
  await prisma.timetableEntry.deleteMany()
  await prisma.leaveRequest.deleteMany()
  await prisma.complaint.deleteMany()
  await prisma.userSetting.deleteMany()
  await prisma.backupRecord.deleteMany()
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
  await prisma.contactMessage.deleteMany()
  await prisma.subject.deleteMany()
  await prisma.semester.deleteMany()
  await prisma.course.deleteMany()
  await prisma.department.deleteMany()
  await prisma.academicSession.deleteMany()
  await prisma.student.deleteMany()
  await prisma.faculty.deleteMany()
  await prisma.instituteProfile.deleteMany()
  await prisma.universityProfile.deleteMany()
  await prisma.session.deleteMany()
  await prisma.account.deleteMany()
  await prisma.verificationToken.deleteMany()
  await prisma.user.deleteMany()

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

  const faculty = await prisma.faculty.create({
    data: {
      userId: facultyUser.id,
      employeeId: "FAC-001",
      department: "Guitar",
      specialization: "Advanced Guitar",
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

  const student = await prisma.student.create({
    data: {
      userId: studentUser.id,
      enrollmentNo: "RAR/GC/2026/0001",
      batch: "Batch A",
      dateOfBirth: new Date("2000-01-15"),
      address: "42, Music Lane, Andheri West, Mumbai - 400053",
    },
  })

  const student2User = await prisma.user.create({
    data: {
      name: "Priya Sharma",
      email: "priya@roan.com",
      password,
      role: "STUDENT",
      phone: "+91 98765 43211",
    },
  })

  const student2 = await prisma.student.create({
    data: {
      userId: student2User.id,
      enrollmentNo: "RAR/GC/2026/0002",
      batch: "Batch A",
      dateOfBirth: new Date("2001-06-20"),
      address: "15, Harmony Apartments, Bandra East, Mumbai - 400051",
    },
  })

  const session = await prisma.academicSession.create({
    data: {
      name: "2026-27",
      startDate: new Date("2026-06-01"),
      endDate: new Date("2027-05-31"),
      isActive: true,
    },
  })

  const guitarDepartment = await prisma.department.create({
    data: {
      name: "Guitar Studies",
      code: "GTR",
      description: "Performance, theory, composition, and practical guitar instruction.",
    },
  })

  const course1 = await prisma.course.create({
    data: {
      name: "Advanced Guitar Mastery",
      code: "GC-ADV-001",
      level: "Advanced",
      duration: "12 Months",
      fee: 35000,
      genre: "General",
      academicSessionId: session.id,
      departmentId: guitarDepartment.id,
    },
  })
  const course2 = await prisma.course.create({
    data: {
      name: "Intermediate Guitar",
      code: "GC-INT-001",
      level: "Intermediate",
      duration: "6 Months",
      fee: 20000,
      genre: "General",
      academicSessionId: session.id,
      departmentId: guitarDepartment.id,
    },
  })
  await prisma.course.create({
    data: {
      name: "Beginner Guitar",
      code: "GC-BEG-001",
      level: "Beginner",
      duration: "6 Months",
      fee: 15000,
      genre: "Acoustic",
      academicSessionId: session.id,
      departmentId: guitarDepartment.id,
    },
  })
  await prisma.course.create({
    data: {
      name: "Electric Guitar",
      code: "GC-ELC-001",
      level: "All Levels",
      duration: "6 Months",
      fee: 22000,
      genre: "Electric",
      academicSessionId: session.id,
      departmentId: guitarDepartment.id,
    },
  })

  const sem1 = await prisma.semester.create({
    data: {
      name: "Semester 1",
      courseId: course1.id,
      order: 1,
      startDate: new Date("2026-06-01"),
      endDate: new Date("2026-11-30"),
    },
  })
  const sem2 = await prisma.semester.create({
    data: {
      name: "Semester 2",
      courseId: course1.id,
      order: 2,
      startDate: new Date("2027-01-01"),
      endDate: new Date("2027-05-31"),
    },
  })
  const sem3 = await prisma.semester.create({
    data: {
      name: "Semester 1",
      courseId: course2.id,
      order: 1,
      startDate: new Date("2026-06-01"),
      endDate: new Date("2026-11-30"),
    },
  })

  const subjects = await Promise.all([
    prisma.subject.create({
      data: { name: "Guitar Performance Theory", code: "GPT-101", credits: 4, semesterId: sem1.id },
    }),
    prisma.subject.create({
      data: { name: "Music Theory Advanced", code: "MTA-101", credits: 3, semesterId: sem1.id },
    }),
    prisma.subject.create({
      data: { name: "Ear Training", code: "ET-101", credits: 2, semesterId: sem1.id },
    }),
    prisma.subject.create({
      data: { name: "Stage Performance", code: "SP-101", credits: 3, semesterId: sem1.id },
    }),
    prisma.subject.create({
      data: { name: "Advanced Composition", code: "AC-201", credits: 4, semesterId: sem2.id },
    }),
    prisma.subject.create({
      data: { name: "Master Class", code: "MC-201", credits: 3, semesterId: sem2.id },
    }),
  ])

  await prisma.faculty.update({
    where: { id: faculty.id },
    data: { departmentId: guitarDepartment.id },
  })

  await prisma.enrollment.create({
    data: {
      studentId: student.id,
      courseId: course1.id,
      semesterId: sem1.id,
      academicSessionId: session.id,
      status: "ACTIVE",
    },
  })
  await prisma.enrollment.create({
    data: {
      studentId: student2.id,
      courseId: course2.id,
      semesterId: sem3.id,
      academicSessionId: session.id,
      status: "ACTIVE",
    },
  })

  const examSetting = await prisma.examSetting.create({
    data: {
      courseId: course1.id,
      name: "Semester 1 Examination 2026",
      examDate: new Date("2026-12-01"),
      formDeadline: new Date("2026-11-15"),
      fee: 1500,
      isActive: true,
      examType: "SEMESTER",
    },
  })

  await prisma.examSetting.create({
    data: {
      courseId: course2.id,
      name: "Semester 1 Examination 2026",
      examDate: new Date("2026-12-05"),
      formDeadline: new Date("2026-11-20"),
      fee: 1200,
      isActive: true,
      examType: "SEMESTER",
    },
  })

  await prisma.examApplication.create({
    data: {
      studentId: student.id,
      examSettingId: examSetting.id,
      semesterId: sem1.id,
      status: "APPLIED",
      submittedAt: new Date("2026-10-20"),
    },
  })

  const exam1 = await prisma.exam.create({
    data: {
      semesterId: sem1.id,
      name: "Guitar Performance Theory Exam",
      examDate: new Date("2026-12-02"),
      totalMarks: 100,
      passingMarks: 40,
      type: "THEORY",
    },
  })
  const exam2 = await prisma.exam.create({
    data: {
      semesterId: sem1.id,
      name: "Music Theory Advanced Exam",
      examDate: new Date("2026-12-04"),
      totalMarks: 100,
      passingMarks: 40,
      type: "THEORY",
    },
  })
  const exam3 = await prisma.exam.create({
    data: {
      semesterId: sem1.id,
      name: "Practical Performance",
      examDate: new Date("2026-12-06"),
      totalMarks: 100,
      passingMarks: 40,
      type: "PRACTICAL",
    },
  })

  await prisma.result.create({
    data: { studentId: student.id, examId: exam1.id, marks: 85, grade: "A", status: "PASS" },
  })
  await prisma.result.create({
    data: { studentId: student.id, examId: exam2.id, marks: 78, grade: "B+", status: "PASS" },
  })
  await prisma.result.create({
    data: { studentId: student.id, examId: exam3.id, marks: 92, grade: "A+", status: "PASS" },
  })

  const statuses = [
    "PRESENT",
    "PRESENT",
    "PRESENT",
    "ABSENT",
    "PRESENT",
    "PRESENT",
    "LEAVE",
    "PRESENT",
    "PRESENT",
    "PRESENT",
  ]
  for (let month = 0; month < 5; month++) {
    for (let day = 1; day <= 25; day++) {
      const date = new Date(2026, 5 + month, day)
      if (date.getDay() === 0) continue
      const status = statuses[day % statuses.length]
      await prisma.attendance.create({
        data: {
          studentId: student.id,
          facultyId: faculty.id,
          date,
          status,
          markedBy: faculty.id,
          isVerified: true,
        },
      })
    }
  }

  for (let month = 0; month < 5; month++) {
    for (let day = 1; day <= 25; day++) {
      const date = new Date(2026, 5 + month, day)
      if (date.getDay() === 0) continue
      const status = statuses[(day + 3) % statuses.length]
      await prisma.attendance.create({
        data: {
          studentId: student2.id,
          facultyId: faculty.id,
          date,
          status,
          markedBy: faculty.id,
          isVerified: true,
        },
      })
    }
  }

  for (const subject of subjects.slice(0, 4)) {
    await prisma.assessment.create({
      data: {
        subjectId: subject.id,
        facultyId: faculty.id,
        studentId: student.id,
        marks: 28,
        maxMarks: 30,
        type: "INTERNAL",
      },
    })
    await prisma.assessment.create({
      data: {
        subjectId: subject.id,
        facultyId: faculty.id,
        studentId: student.id,
        marks: 42,
        maxMarks: 50,
        type: "MIDTERM",
      },
    })
    await prisma.assessment.create({
      data: {
        subjectId: subject.id,
        facultyId: faculty.id,
        studentId: student2.id,
        marks: 24,
        maxMarks: 30,
        type: "INTERNAL",
      },
    })
    await prisma.assessment.create({
      data: {
        subjectId: subject.id,
        facultyId: faculty.id,
        studentId: student2.id,
        marks: 38,
        maxMarks: 50,
        type: "MIDTERM",
      },
    })
  }

  const assignment = await prisma.assignment.create({
    data: {
      title: "Modal Improvisation Study",
      description: "Record and submit a two-minute improvisation using two contrasting modes.",
      subjectId: subjects[0].id,
      courseId: course1.id,
      facultyId: faculty.id,
      dueAt: new Date("2026-08-20"),
      maxMarks: 50,
      isPublished: true,
    },
  })

  await prisma.assignmentSubmission.create({
    data: {
      assignmentId: assignment.id,
      studentId: student.id,
      content: "Practice notes and recording submitted for review.",
      status: "GRADED",
      marks: 44,
      feedback: "Strong phrasing and control. Improve transitions between modes.",
      gradedAt: new Date("2026-08-18"),
    },
  })

  await prisma.timetableEntry.createMany({
    data: [
      {
        semesterId: sem1.id,
        subjectId: subjects[0].id,
        facultyId: faculty.id,
        dayOfWeek: 1,
        startTime: "10:00",
        endTime: "11:30",
        room: "Studio 1",
      },
      {
        semesterId: sem1.id,
        subjectId: subjects[1].id,
        facultyId: faculty.id,
        dayOfWeek: 3,
        startTime: "11:00",
        endTime: "12:30",
        room: "Theory Lab",
      },
      {
        semesterId: sem1.id,
        subjectId: subjects[2].id,
        facultyId: faculty.id,
        dayOfWeek: 5,
        startTime: "09:30",
        endTime: "10:30",
        room: "Ear Lab",
      },
    ],
  })

  await prisma.leaveRequest.create({
    data: {
      studentId: student.id,
      startDate: new Date("2026-07-20"),
      endDate: new Date("2026-07-21"),
      reason: "Family medical appointment outside the city.",
      status: "APPROVED",
      reviewerId: faculty.id,
      reviewedAt: new Date("2026-07-16"),
      reviewComment: "Approved. Coordinate missed practical work.",
    },
  })

  await prisma.complaint.create({
    data: {
      userId: studentUser.id,
      category: "FACILITIES",
      subject: "Practice room booking conflict",
      description: "The assigned practice room was double-booked during the scheduled session.",
      priority: "MEDIUM",
      status: "RESOLVED",
      resolution: "A booking validation rule was added and an alternate slot was assigned.",
      resolvedAt: new Date("2026-07-03"),
    },
  })

  await prisma.userSetting.createMany({
    data: [
      { userId: studentUser.id, theme: "DARK", emailNotifications: true, pushNotifications: true },
      { userId: facultyUser.id, theme: "DARK", emailNotifications: true, pushNotifications: false },
      { userId: adminUser.id, theme: "SYSTEM", emailNotifications: true, pushNotifications: true },
    ],
  })

  await prisma.fee.create({
    data: {
      studentId: student.id,
      enrollmentId: null,
      amount: 35000,
      status: "CLEARED",
      dueDate: new Date("2026-06-15"),
      paidAt: new Date("2026-06-10"),
    },
  })
  await prisma.fee.create({
    data: {
      studentId: student.id,
      enrollmentId: null,
      amount: 1500,
      status: "CLEARED",
      dueDate: new Date("2026-11-15"),
      paidAt: new Date("2026-11-01"),
    },
  })
  await prisma.fee.create({
    data: {
      studentId: student2.id,
      enrollmentId: null,
      amount: 20000,
      status: "PENDING",
      dueDate: new Date("2026-06-15"),
      paidAt: null,
    },
  })

  await prisma.certificate.create({
    data: {
      studentId: student.id,
      name: "Intermediate Guitar Completion",
      type: "COURSE_COMPLETION",
      issueDate: new Date("2025-12-15"),
      certificateId: "RAR-CERT-001",
      isApproved: true,
    },
  })

  const notifications = [
    {
      title: "Semester 1 Examination Schedule Released",
      content:
        "The examination schedule for Semester 1 has been released. Check the exams page for details.",
      category: "EXAM",
      isPublic: true,
    },
    {
      title: "Fee Payment Deadline Extended",
      content:
        "The fee payment deadline has been extended to 20th July to accommodate late enrolments.",
      category: "FEE",
      isPublic: true,
    },
    {
      title: "Annual Concert Auditions",
      content:
        "Auditions for the annual concert will be held on 10th July. Register at the front desk.",
      category: "EVENT",
      isPublic: true,
    },
    {
      title: "Academy Holiday - Independence Day",
      content: "The academy will remain closed on 15th August on account of Independence Day.",
      category: "HOLIDAY",
      isPublic: true,
    },
    {
      title: "New Batch Starting Soon",
      content: "The next beginner guitar batch starts on 1st August. Spread the word!",
      category: "GENERAL",
      isPublic: true,
    },
    {
      title: "Exam Form Submission Open",
      content: "Exam forms for Semester 1 are now open. Deadline: 15th November 2026.",
      category: "EXAM",
      targetRole: "STUDENT",
      isPublic: false,
    },
    {
      title: "Faculty Meeting Scheduled",
      content: "All faculty members are requested to attend the meeting on 5th July.",
      category: "EVENT",
      targetRole: "FACULTY",
      isPublic: false,
    },
  ]

  for (const notif of notifications) {
    await prisma.notification.create({ data: notif })
  }

  const events = [
    {
      title: "Semester 1 Begins",
      description: "Start of the academic year 2026-27",
      eventDate: new Date("2026-06-01"),
      eventType: "EVENT",
      isHoliday: false,
    },
    {
      title: "Independence Day",
      description: "National holiday",
      eventDate: new Date("2026-08-15"),
      eventType: "HOLIDAY",
      isHoliday: true,
    },
    {
      title: "Dussehra Break",
      description: "Academy closed for Dussehra",
      eventDate: new Date("2026-10-21"),
      eventType: "HOLIDAY",
      isHoliday: true,
    },
    {
      title: "Diwali Break",
      description: "Academy closed for Diwali",
      eventDate: new Date("2026-11-12"),
      eventType: "HOLIDAY",
      isHoliday: true,
    },
    {
      title: "Annual Concert",
      description: "Annual concert and student showcase",
      eventDate: new Date("2026-12-20"),
      eventType: "EVENT",
      isHoliday: false,
    },
    {
      title: "Semester 1 Exams Start",
      description: "End-semester examinations begin",
      eventDate: new Date("2026-12-01"),
      eventType: "EXAM",
      isHoliday: false,
    },
    {
      title: "Semester 1 Ends",
      description: "Conclusion of Semester 1",
      eventDate: new Date("2026-11-30"),
      eventType: "EVENT",
      isHoliday: false,
    },
    {
      title: "Republic Day",
      description: "National holiday",
      eventDate: new Date("2027-01-26"),
      eventType: "HOLIDAY",
      isHoliday: true,
    },
  ]

  for (const event of events) {
    await prisma.academicEvent.create({ data: event })
  }

  console.log("✅ Seed data created successfully!")
  console.log("")
  console.log("Demo Accounts:")
  console.log("  Super Admin: admin@roan.com / password123")
  console.log("  Institute:   institute@roan.com / password123")
  console.log("  University:  university@roan.com / password123")
  console.log("  Faculty:     faculty@roan.com / password123")
  console.log("  Student:     student@roan.com / password123")
  console.log("  Student 2:   priya@roan.com / password123")
  console.log("")
  console.log("Enrollment Numbers:")
  console.log("  Arjun Mehta: RAR/GC/2026/0001")
  console.log("  Priya Sharma: RAR/GC/2026/0002")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
