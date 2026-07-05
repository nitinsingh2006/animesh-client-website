import ApiCollectionPage from "@/components/portal/ApiCollectionPage"

export default function LeavePage() {
  return (
    <ApiCollectionPage
      title="Leave Requests"
      description="Submitted leave requests and review status."
      endpoint="/api/student/leave"
      collectionKey="requests"
    />
  )
}
