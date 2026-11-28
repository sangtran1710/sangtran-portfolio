"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background pt-6 pb-12">
      <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-4 px-6 text-[13px] text-quiet sm:px-8">
        <p className="inline-flex items-baseline gap-2.5 font-sans">
          <span>&copy; {year} Henry Tran</span>
          <span className="font-hand text-[19px] leading-none text-[#B8522A]">Henry.</span>
        </p>
        <p className="font-sans">Senior VFX Artist · Ho Chi Minh City</p>
      </div>
    </footer>
  );
}
