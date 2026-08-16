export default function Invoice({ data }: { data: string }) {
  return <div dangerouslySetInnerHTML={{ __html: data }} />;
}
