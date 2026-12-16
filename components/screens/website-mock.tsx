/** A client website, designed (not templated). Design size 1100×688. */
export function WebsiteMock() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f4efe6] text-[#1f1a14]">
      <div className="flex items-center justify-between px-12 py-6">
        <div className="text-[19px] font-black tracking-tight">
          Kora<span className="text-[#8f5524]">.</span>
        </div>
        <div className="flex gap-8 text-[13px] font-bold opacity-80">
          <span>Living</span>
          <span>Dining</span>
          <span>Bedroom</span>
          <span>Projects</span>
          <span>Visit us</span>
        </div>
        <div className="rounded-full bg-[#1f1a14] px-4 py-2 text-[12px] font-extrabold text-[#f4efe6]">Chat on WhatsApp</div>
      </div>

      <div className="grid grid-cols-[1.05fr_1fr] gap-10 px-12 pt-8">
        <div data-brick>
          <div className="text-[12px] font-extrabold tracking-[0.14em] text-[#8f5524] uppercase">Handmade in Abuja</div>
          <div className="mt-4 text-[58px] leading-[1.02] font-black tracking-[-0.03em]">
            Furniture that outlives the trend.
          </div>
          <div className="mt-5 max-w-[400px] text-[16px] leading-relaxed opacity-75">
            Solid iroko and hand-woven fabric, made to order in our Lokogoma workshop. Delivered across Nigeria.
          </div>
          <div className="mt-8 flex gap-3">
            <div className="rounded-full bg-[#1f1a14] px-6 py-3 text-[14px] font-extrabold text-[#f4efe6]">Shop the collection</div>
            <div className="rounded-full border-2 border-[#1f1a14]/20 px-6 py-3 text-[14px] font-extrabold">Book a visit</div>
          </div>
        </div>
        <div data-brick className="relative h-[430px]">
          <div className="absolute inset-x-6 top-0 bottom-0 rounded-t-[200px] bg-[#c98b55]" />
          <div className="absolute inset-x-6 top-0 bottom-0 overflow-hidden rounded-t-[200px]">
            <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[#8c5a33]" />
            <div className="absolute bottom-[30%] left-[14%] h-[26%] w-[72%] rounded-[28px] bg-[#55633f]" />
            <div className="absolute bottom-[42%] left-[18%] h-[22%] w-[64%] rounded-t-[26px] bg-[#66764c]" />
            <div className="absolute bottom-[22%] left-[18%] h-[10%] w-[4%] bg-[#3c2a1b]" />
            <div className="absolute right-[18%] bottom-[22%] h-[10%] w-[4%] bg-[#3c2a1b]" />
            <div className="absolute top-[16%] right-[16%] size-20 rounded-full bg-[#f2c97e]/80" />
          </div>
          <div className="absolute bottom-6 -left-2 rounded-2xl bg-[#f4efe6] px-4 py-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)]">
            <div className="text-[11px] font-bold uppercase opacity-80">Lagos 2-seater · Olive</div>
            <div className="text-[18px] font-black">₦485,000</div>
          </div>
        </div>
      </div>
    </div>
  );
}
