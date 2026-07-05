import ApiCollectionPage from "@/components/portal/ApiCollectionPage"

export default function ComplaintsPage() {
  return (
    <ApiCollectionPage
      title="Complaints"
      description="Track support and grievance requests."
      endpoint="/api/student/complaints"
      collectionKey="complaints"
    />
  )
}
