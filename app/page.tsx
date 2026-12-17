import PatientForm from "@/components/forms/PatientForm";
import PasskeyModal from "@/components/PasskeyModal";
import Image from "next/image";
import Link from "next/link";

export default async function Home({ searchParams }: SearchParamProps) {
  const { admin } = await searchParams;
  const isAdmin = admin === "true";

  return (
    <div className="flex min-h-screen flex-col lg:h-screen lg:max-h-screen lg:flex-row">
      {isAdmin && <PasskeyModal />}
      <section className="remove-scrollbar container flex-none lg:my-auto lg:max-h-full lg:w-[45%] lg:max-w-[45%] lg:flex-none xl:w-[42%] xl:max-w-[42%]">
        <div className="sub-container max-w-[530px]">
          <Image
            src="/assets/icons/logo-full.svg"
            height={1000}
            width={1000}
            alt="patient"
            className="mb-12 h-10 w-fit"
          />

          <PatientForm />

          <div className="text-14-regular mt-20 flex justify-between">
            <p className="justify-items-end text-dark-600 xl:text-left">
              ©2026 Care Plus. All rights reserved.
            </p>
            <Link href="/?admin=true" className="text-green-500">
              Admin
            </Link>
          </div>
        </div>
      </section>

      <div className="flex w-full items-center justify-center px-4 pb-6 lg:h-full lg:flex-1 lg:bg-dark-200/50 lg:p-3 xl:p-4">
        <Image
          src="/assets/images/onboarding-img.webp"
          alt="CarePlus app preview"
          width={1192}
          height={1200}
          quality={100}
          loading="eager"
          sizes="(max-width: 1023px) 95vw, 56vw"
          className="h-auto w-full rounded-2xl border border-white/10 object-contain shadow-2xl lg:max-h-full lg:w-auto lg:max-w-full"
        />
      </div>
    </div>
  );
}
