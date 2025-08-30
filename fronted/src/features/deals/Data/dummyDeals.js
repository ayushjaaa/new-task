export const dummyDeals = [
    {
      stage: "Negotiating",
      totalBudget: 12000,
      deals: [
        {
          id: 1,
          client: { name: "Chandan Kalita", initials: "CK" },
          dealName: "Chandan Deal",
          budget: 5000,
          assignee: { name: "Michael Speed", initials: "MS" },
          date: "2025-08-20", 
          active: true
        },
        {
          id: 2,
          client: { name: "Michael Speed", initials: "MS" },
          dealName: "Some Deal 4",
          budget: 7000,
          assignee: { name: "Michael Speed", initials: "MS" },
          date: "2025-08-22",
          active: false
        },
      ],
    },
    {
      stage: "Kickback",
      totalBudget: 10000,
      deals: [
        {
          id: 3,
          client: { name: "Aman Sharma", initials: "AS" },
          dealName: "Kickback Deal",
          budget: 10000,
          assignee: { name: "Michael Speed", initials: "MS" },
          date: "2025-08-25",
          active: true
        },
      ],
    },
  ];
  