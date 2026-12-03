type OrderProgressProps = {
  status: "pending" | "diproses" | "selesai" | "dibatalkan";
};

const steps = [
  { label: "Pesanan diterima", desc: "Pesanan kamu berhasil dibuat." },
  { label: "Menunggu pembayaran", desc: "Selesaikan pembayaran supaya kami mulai proses." },
  { label: "Sedang diproses", desc: "Kue kamu sedang dipanggang & dihias." },
  { label: "Siap diambil", desc: "Kue sudah selesai, siap diambil sesuai jadwal." },
];

export default function OrderProgress({ status }: OrderProgressProps) {
  if (status === "dibatalkan") return null;

  const currentIndex = status === "pending" ? 1 : status === "diproses" ? 2 : 4;

  return (
    <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6">
      {steps.map((step, i) => {
        const isDone = i < currentIndex;
        const isCurrent = i === currentIndex;
        const isLast = i === steps.length - 1;

        return (
          <div key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  isDone
                    ? "bg-[#D1477A] border-[#D1477A]"
                    : isCurrent
                    ? "border-[#D1477A] bg-white animate-pulse"
                    : "border-[#3B2417]/15 bg-white"
                }`}
              >
                {isDone && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6.2L4.8 9L10 3"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {isCurrent && <div className="h-2 w-2 rounded-full bg-[#D1477A]" />}
              </div>
              {!isLast && (
                <div
                  className={`w-0.5 flex-1 min-h-[28px] transition-colors duration-300 ${
                    isDone ? "bg-[#D1477A]" : "bg-[#3B2417]/10"
                  }`}
                />
              )}
            </div>

            <div className={`pb-6 ${isLast ? "pb-0" : ""}`}>
              <p
                className={`text-sm font-medium ${
                  isDone || isCurrent ? "text-[#3B2417]" : "text-[#3B2417]/40"
                }`}
              >
                {step.label}
              </p>
              <p className={`text-xs mt-0.5 ${isDone || isCurrent ? "text-[#3B2417]/50" : "text-[#3B2417]/30"}`}>
                {step.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}