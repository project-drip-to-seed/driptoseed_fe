import RiseCards from "@/components/shared/rise-cards";

// The design leaves the amounts as "₹X" placeholders; they are shown as written.
const cards = [
  {
    lead: "Per-view earnings:",
    text: "Earn according to your content views",
  },
  { lead: "Bonuses:", text: "for hitting view milestones or consistency" },
  { lead: "Payouts:", text: "monthly via UPI/bank transfer, minimum ₹X" },
];

// "Get paid for the views your clips earn": cards that stack as you scroll.
const Earnings = () => (
  <RiseCards
    title="Get paid for the views your clips earn"
    subtitle="The better your clips perform, the more you make"
    cards={cards}
  />
);

export default Earnings;
