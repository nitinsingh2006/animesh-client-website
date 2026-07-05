import ApiCollectionPage from "@/components/portal/ApiCollectionPage"

export default function FeesPage() {
  return (
    <ApiCollectionPage
      title="Fees"
      description="Payment history, outstanding balances, and due dates."
      endpoint="/api/student/fees"
      collectionKey="fees"
    />
  )
}
