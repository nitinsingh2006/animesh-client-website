import ApiCollectionPage from "@/components/portal/ApiCollectionPage"

export default function AssignmentsPage() {
  return (
    <ApiCollectionPage
      title="Assignments"
      description="Published coursework and submission status."
      endpoint="/api/student/assignments"
      collectionKey="assignments"
    />
  )
}
