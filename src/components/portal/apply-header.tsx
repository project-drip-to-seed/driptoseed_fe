import Link from "next/link";

const ROLES = ["creator", "editor"] as const;

// The top of the two apply pages: title and line on the left, a Creator / Editor switch on the right.
export default function ApplyHeader({ role, description }: { role: (typeof ROLES)[number]; description: string }) {
  return (
    <header className="mx-auto flex max-w-[1280px] flex-col items-center justify-between text-center md:text-left gap-8 px-5 pb-10 pt-32 md:flex-row md:items-center lg:px-20 lg:pb-20 lg:pt-[220px]">
      <div className="flex max-w-[860px] flex-col items-center gap-2 md:items-start">
        <h1 className="text-5xl font-semibold leading-[1.25] text-[#780AC1] md:text-[40px] lg:text-5xl">
          {role === "creator" ? "Apply as a creator" : "Apply as an editor"}
        </h1>
        <p className="text-2xl leading-[1.4] text-black md:text-lg lg:text-2xl">{description}</p>
      </div>
      <nav aria-label="Apply as" className="flex shrink-0 gap-1 rounded-full bg-[#EED7FF] p-2">
        {ROLES.map((option) => (
          <Link
            key={option}
            href={`/apply/${option}`}
            aria-current={option === role ? "page" : undefined}
            className={`rounded-full px-5 py-2 text-lg font-semibold capitalize transition duration-300 ${
              option === role ? "bg-[#780AC1] text-white" : "text-black hover:bg-white hover:text-[#780AC1]"
            }`}
          >
            {option}
          </Link>
        ))}
      </nav>
    </header>
  );
}
