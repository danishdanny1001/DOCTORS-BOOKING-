export const doctorColumns = [
  {
    accessorKey: "name",
    header: "Doctor Name",
    size: 250,
  },
  {
    accessorKey: "email",
    header: "Email",
    size: 200,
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
    accessorKey: "specialization",
    header: "Specialization",
    size: 200,
  },
  {
    accessorKey: "experience",
    header: "Experience (Years)",
    size: 50,
  },
  {
    accessorKey: "location",
    header: "Location",
    size: 100,
  },

  {
    accessorKey: "availableSlots",
    header: "Available Slots",
    cell: ({ row }) => {
      const slotsData = row.original.availableSlots || [];
      return slotsData.length > 0 ? (
        <div className="space-y-1">
          {slotsData.map((daySlot, i) => (
            <div key={i}>
              <strong>{daySlot.day}:</strong>{" "}
              {daySlot.slots
                ?.map((s) => `${s.startTime} - ${s.endTime}`)
                .join(", ")}
            </div>
          ))}
        </div>
      ) : (
        "-"
      );
    },
    size: 250,
  },
  {
    accessorKey: "isActive",
    header: "Active",
    cell: ({ getValue }) =>
      getValue() ? (
        <span className="text-green-600 font-semibold">Yes</span>
      ) : (
        <span className="text-red-600 font-semibold">No</span>
      ),
    size: 50,
  },
];
