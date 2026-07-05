import ApiCollectionPage from "@/components/portal/ApiCollectionPage"

export default function TimetablePage() {
  return (
    <ApiCollectionPage
      title="Timetable"
      description="Your current semester class schedule."
      endpoint="/api/student/timetable"
      collectionKey="entries"
    />
  )
}
