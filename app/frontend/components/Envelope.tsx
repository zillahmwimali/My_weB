// A closed envelope with a plum wax seal, drawn with CSS shapes.
export default function Envelope() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[3/2] w-full max-w-sm overflow-hidden rounded-md bg-[#eadcd4] shadow-[0_18px_30px_-18px_rgb(70_32_52/0.45)]"
    >
      {/* side folds */}
      <div className="absolute inset-0 bg-[#e3d2c9] [clip-path:polygon(0_0,50%_58%,0_100%)]" />
      <div className="absolute inset-0 bg-[#e3d2c9] [clip-path:polygon(100%_0,50%_58%,100%_100%)]" />
      {/* bottom fold */}
      <div className="absolute inset-0 bg-[#ddcbc1] [clip-path:polygon(0_100%,50%_52%,100%_100%)]" />
      {/* top flap, closed */}
      <div className="absolute inset-0 bg-[#efe3dc] drop-shadow-sm [clip-path:polygon(0_0,100%_0,50%_60%)]" />
      {/* wax seal: slightly uneven, like real wax */}
      <div className="absolute top-[60%] left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[48%_52%_50%_46%] bg-plum shadow-[inset_0_-3px_6px_rgb(0_0_0/0.25),0_3px_6px_rgb(70_32_52/0.35)]">
        <div className="grid size-11 place-items-center rounded-full border border-paper/25 text-xl font-black text-paper/90">
          Z
        </div>
      </div>
    </div>
  )
}
