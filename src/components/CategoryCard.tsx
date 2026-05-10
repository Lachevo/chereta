import Link from "next/link";
import { Category } from "@/data/types";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="block p-6 rounded-lg border border-border bg-surface hover:border-primary transition-colors group"
    >
      <div className="flex justify-between items-start mb-4">
        {/* Simple initial letter as a minimalist icon since we removed emojis */}
        <div className="w-10 h-10 flex items-center justify-center bg-background border border-border rounded-md font-semibold text-primary">
          {category.name.charAt(0)}
        </div>
        <span className="text-xs text-text-muted">{category.itemCount}</span>
      </div>
      <h3 className="font-medium text-foreground mb-1 group-hover:underline underline-offset-2">
        {category.name}
      </h3>
      <p className="text-sm text-text-muted line-clamp-2">
        {category.description}
      </p>
    </Link>
  );
}
