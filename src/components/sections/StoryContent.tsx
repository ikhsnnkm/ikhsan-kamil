import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

const principles = [
  {
    label: "Fondasi",
    text: "Latar belakang Informatika yang membentuk cara saya memecahkan masalah — terstruktur, dapat diuji, dan berakar pada prinsip kerja sistem.",
  },
  {
    label: "Jangkauan",
    text: "Menguasai berbagai layer aplikasi: perancangan skema basis data, arsitektur API, hingga antarmuka pengguna yang responsif.",
  },
  {
    label: "Pola Pikir",
    text: "Rekayasa perangkat lunak dengan intensi — Clean Architecture dibanding solusi instan, dan antarmuka yang dipikirkan secara matang.",
  },
];

export function StoryContent() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-32">
      <div className="space-y-6">
        <p className="text-lg leading-relaxed text-ink">
          Saya Ikhsan Kamil, seorang Fullstack Developer dengan latar belakang pendidikan Informatika. Ketertarikan saya pada rekayasa perangkat lunak dimulai dari pemahaman mendalam tentang cara kerja sistem di balik layar — hingga berkembang menjadi kemampuan membangun produk digital end-to-end.
        </p>
        <p className="text-base leading-relaxed text-muted">
          Saya memperhatikan alur data secara menyeluruh: bagaimana data dimodelkan di database, disajikan melalui REST API, dan akhirnya ditayangkan dengan nyaman di layar pengguna. Fleksibilitas ini yang mendorong saya mendalami fullstack development.
        </p>
        <p className="text-base leading-relaxed text-muted">
          Dalam praktiknya, hal ini berarti menerapkan pola pikir rekayasa yang matang: arsitektur yang bersih, kode yang mudah dirawat, dan antarmuka yang dibangun dengan ketelitian setingkat dengan sistem backend di belakangnya.
        </p>
      </div>

      <div className="rounded-3xl border border-border bg-surface p-8 lg:p-10">
        <SectionEyebrow>Prinsip Kerja Saya</SectionEyebrow>
        <ul className="mt-6 space-y-6">
          {principles.map((item) => (
            <li key={item.label} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}