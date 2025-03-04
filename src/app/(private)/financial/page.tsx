import TableEmployees from "@/app/(private)/contacts/_components/table";

export default function UserPage() {

  return (
    <div className="flex w-full flex-col">
      <h1>Employees</h1>
      <div>
        <TableEmployees/>
      </div>
    </div>
  )
}