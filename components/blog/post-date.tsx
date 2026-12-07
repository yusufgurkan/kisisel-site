const dateFormatter = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function PostDate({ date }: { date: Date }) {
  return (
    <time className="text-sm text-muted" dateTime={date.toISOString().slice(0, 10)}>
      {dateFormatter.format(date)}
    </time>
  );
}
