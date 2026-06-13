export const patientColumns = [
  {
    accessorKey: "name",
    header: "Name",
    size: 200,
  },
  {
    accessorKey: "email",
    header: "Email",
    size: 150,
  },
  {
    accessorKey: "phone",
    header: "Phone",
    size: 150,
  },
  {
    accessorKey: "gender",
    header: "Gender",
    size: 100,
  },
  {
    accessorKey: "dob",
    header: "Date of Birth",
    cell: ({ getValue }) =>
      new Date(getValue()).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    size: 150,
  },
  {
    accessorKey: "height",
    header: "Height (cm)",
    size: 100,
  },
  {
    accessorKey: "weight",
    header: "Weight (kg)",
    size: 100,
  },
  {
    accessorKey: "location",
    header: "Location",
    size: 150,
  },
  {
    accessorKey: "isVerified",
    header: "Verified",
    cell: ({ getValue }) =>
      getValue() ? (
        <span className="text-green-600 font-semibold">Yes</span>
      ) : (
        <span className="text-red-600 font-semibold">No</span>
      ),
    size: 100,
  },
];
