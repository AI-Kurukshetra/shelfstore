type ProductGalleryProps = {
  images: string[];
};

export default function ProductGallery({ images }: ProductGalleryProps) {
  const placeholders = images.length > 0 ? images : ["", "", ""];

  return (
    <section>
      <div className="mb-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-brand-200 text-brand-700">
        Main Product Image
      </div>
      <div className="grid grid-cols-3 gap-3">
        {placeholders.map((_, index) => (
          <div
            key={`thumb-${index}`}
            className="flex aspect-square items-center justify-center rounded-lg bg-brand-100 text-xs text-brand-600"
          >
            Thumbnail {index + 1}
          </div>
        ))}
      </div>
    </section>
  );
}
