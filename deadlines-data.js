/*
  DEADLINES — shown in the "Upcoming due dates" card on the Home page.

  MONTHLY: dates that repeat every month (shown automatically).
           "months" (1-12) limits a date to those months only.
  YEARLY:  dates that repeat every year: month (1-12), day, label.
           Hidden on a date that already has a SPECIAL entry of the same kind.
  SPECIAL: one-off dates and government extensions. Add new ones here;
           past dates are hidden automatically, so old entries can stay.

  date  : "YYYY-MM-DD"
  label : short description
*/
window.DEADLINES = {
  monthly: [
    { day: 7,  label: "TDS / TCS deposit for previous month", aprilDay: 30 },
    { day: 11, label: "GSTR-1 (monthly filers)" },
    { day: 15, label: "PF & ESI contributions" },
    { day: 13, label: "IFF (QRMP filers, optional)", months: [2, 3, 5, 6, 8, 9, 11, 12] },
    { day: 20, label: "GSTR-3B (monthly filers)" },
    { day: 25, label: "GST PMT-06 tax payment (QRMP filers)", months: [2, 3, 5, 6, 8, 9, 11, 12] }
  ],
  yearly: [
    { month: 6,  day: 15, label: "Advance tax, 1st instalment (15%)" },
    { month: 9,  day: 15, label: "Advance tax, 2nd instalment (45%)" },
    { month: 12, day: 15, label: "Advance tax, 3rd instalment (75%)" },
    { month: 3,  day: 15, label: "Advance tax, 4th instalment (100%)" },
    { month: 7,  day: 31, label: "Quarterly TDS / TCS statements (Apr–Jun)" },
    { month: 10, day: 31, label: "Quarterly TDS / TCS statements (Jul–Sep)" },
    { month: 1,  day: 31, label: "Quarterly TDS / TCS statements (Oct–Dec)" },
    { month: 5,  day: 31, label: "Quarterly TDS / TCS statements (Jan–Mar)" },
    { month: 1,  day: 13, label: "GSTR-1 (QRMP filers, Oct–Dec quarter)" },
    { month: 4,  day: 13, label: "GSTR-1 (QRMP filers, Jan–Mar quarter)" },
    { month: 7,  day: 13, label: "GSTR-1 (QRMP filers, Apr–Jun quarter)" },
    { month: 10, day: 13, label: "GSTR-1 (QRMP filers, Jul–Sep quarter)" },
    { month: 1,  day: 24, label: "GSTR-3B (QRMP filers in Punjab, Oct–Dec quarter)" },
    { month: 4,  day: 24, label: "GSTR-3B (QRMP filers in Punjab, Jan–Mar quarter)" },
    { month: 7,  day: 24, label: "GSTR-3B (QRMP filers in Punjab, Apr–Jun quarter)" },
    { month: 10, day: 24, label: "GSTR-3B (QRMP filers in Punjab, Jul–Sep quarter)" }
  ],
  special: [
    { date: "2026-12-15", label: "Advance tax, 3rd instalment (75%), FY 2026-27" },
    { date: "2026-12-31", label: "Belated / revised ITR, AY 2026-27 (revised return without fee)" },
    { date: "2026-12-31", label: "AOC-4, FY 2025-26 (extended)" },
    { date: "2026-12-31", label: "CRA-4, FY 2025-26 (without additional fees)" },
    { date: "2026-12-31", label: "GSTR-9 / GSTR-9C, FY 2025-26" },
    { date: "2027-01-01", label: "E-invoicing mandatory for RCM self-invoices (RCMDOM / RCMIMP)" },
    { date: "2027-01-31", label: "MGT-7 / MGT-7A, FY 2025-26 (extended)" }
  ]
};
