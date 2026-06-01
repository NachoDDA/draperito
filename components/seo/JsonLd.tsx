type Props = {
  data: Record<string, unknown>;
};

/** Injects schema.org JSON-LD — invisible to users, consumed by search engines. */
export function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
