import Link from "next/link";

/** Visible breadcrumb trail. Pair with `breadcrumbJsonLd` using the same names and paths. */
export function Breadcrumbs({ label, items }: { label: string; items: { name: string; href: string }[] }) {
  return (
    <nav aria-label={label} className="wrap pt-6">
      <ol className="annot flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.href}-${item.name}`} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden>/</span>}
              {last ? <span aria-current="page">{item.name}</span> : <Link href={item.href} className="hover:underline">{item.name}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
