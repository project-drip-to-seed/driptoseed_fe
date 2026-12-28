import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const ContactHero = () => (
  <section
    className={`${jakarta.className} w-full bg-white bg-[radial-gradient(#E4DCEA_1px,transparent_1px)] [background-size:28px_28px] px-9 pb-14 pt-32 text-center sm:px-5 lg:px-20 lg:pb-[100px] lg:pt-[204px]`}
  >
    <h1 className="text-[48px] font-semibold leading-[1.25] text-[#780AC1] lg:text-5xl">Let&apos;s talk</h1>
    <p className="mt-3 text-2xl leading-[1.35] text-black sm:text-lg lg:text-2xl lg:leading-[1.4]">
      Questions? We&apos;re here to help. Tell us what you need and we&apos;ll point you in the right direction
    </p>
  </section>
);

export default ContactHero;
