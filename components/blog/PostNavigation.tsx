import Link from "next/link";

type NavPost = { titulo: string; slug: string };

export default function PostNavigation({
  prev,
  next,
}: {
  prev: NavPost | null;
  next: NavPost | null;
}) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Navegación entre posts"
      className="border-t py-12"
      style={{ borderColor: "#e8ddd0", backgroundColor: "#faf7f2" }}
    >
      <div className="max-w-3xl mx-auto px-6 flex gap-4">
        {prev ? (
          <Link
            href={`/blog/${prev.slug}`}
            className="group flex-1 p-5 border transition-all duration-200"
            style={{ borderColor: "#e8ddd0", backgroundColor: "#fffef9" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#1c1410";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#e8ddd0";
            }}
          >
            <p
              className="font-sans uppercase tracking-[0.22em] text-[#9c8878] mb-1"
              style={{ fontSize: "9px" }}
            >
              ← Anterior
            </p>
            <p className="font-serif text-base text-[#1c1410] line-clamp-2 leading-snug group-hover:text-[#e3392a] transition-colors duration-200">
              {prev.titulo}
            </p>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {next ? (
          <Link
            href={`/blog/${next.slug}`}
            className="group flex-1 p-5 border text-right transition-all duration-200"
            style={{ borderColor: "#e8ddd0", backgroundColor: "#fffef9" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#1c1410";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#e8ddd0";
            }}
          >
            <p
              className="font-sans uppercase tracking-[0.22em] text-[#9c8878] mb-1"
              style={{ fontSize: "9px" }}
            >
              Siguiente →
            </p>
            <p className="font-serif text-base text-[#1c1410] line-clamp-2 leading-snug group-hover:text-[#e3392a] transition-colors duration-200">
              {next.titulo}
            </p>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </nav>
  );
}
