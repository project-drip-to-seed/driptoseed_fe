import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], style: ["normal", "italic"] });


const problems = [
  { title: "Reach stalls", description: "Posting more on your own page keeps you in the same audience bubble" },
  { title: "Editing eats your week", description: "Cutting clips takes time you'd rather spend creating" },
  { title: "No visibility into what works", description: "You can't tell which moments actually pull in new viewers" },
];

const Followers = () => (
  <section className={`${jakarta.className} flex w-full flex-col items-center gap-10 bg-[#E7D3FB]/40 bg-[radial-gradient(#D5BCEB_1px,transparent_1px)] [background-size:28px_28px] px-5 py-14 text-center text-black lg:p-20`}>
    <div className="flex flex-col gap-4">
      <h2 className="text-[28px] font-semibold leading-[1.26] sm:text-4xl">Your Best Content Deserves More Than Your Followers</h2>
      <p className="text-base leading-[1.26] sm:text-lg">Long Videos Take Days To Make But Only Reach The People Who Already Follow You</p>
    </div>

    {/* cards are as wide as their text, spread across 1120px; on hover purple floods in from a corner */}
    <ul className="grid w-full max-w-[1120px] gap-5 text-left md:grid-cols-3 xl:flex xl:justify-between">
      {problems.map((problem) => (
        <li
          key={problem.title}
          className="group relative isolate overflow-hidden rounded-2xl bg-white p-4 transition duration-300 before:absolute before:-right-5 before:-top-5 before:-z-10 before:size-10 before:scale-0 before:rounded-full before:bg-[#780AC1] before:transition-transform before:duration-700 before:ease-out hover:-translate-y-2 hover:shadow-[0_18px_36px_rgba(120,10,193,0.28)] hover:before:scale-[40] motion-reduce:transition-none motion-reduce:before:transition-none motion-reduce:hover:translate-y-0"
        >
          <h3 className="text-xl font-semibold leading-[1.4] text-[#780AC1] xl:whitespace-nowrap xl:text-2xl transition duration-300 group-hover:translate-x-1 group-hover:text-white">{problem.title}</h3>
          <p className="mt-1.5 text-sm leading-tight transition duration-300 group-hover:translate-x-1 group-hover:text-white xl:w-[284px]">{problem.description}</p>
        </li>
      ))}
    </ul>

    <p className="text-sm font-medium italic leading-[25px] tracking-[0.28em] text-[#780AC1] sm:text-base">~ Drip Fixes All Three ~</p>
  </section>
);

export default Followers;
