interface StatBarProps {
  datasetCount: number;
  publisherCount: number;
  sourceCount: number;
}

export function StatBar({ datasetCount, publisherCount, sourceCount }: StatBarProps) {
  return (
    <p className="text-sm" style={{ color: "var(--color-text-subtle)" }}>
      <Stat value={datasetCount} label="datasets" />
      <Sep />
      <Stat value={publisherCount} label="publishers" />
      <Sep />
      <Stat value={sourceCount} label="data files" />
    </p>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <>
      <span className="tabular-nums font-medium" style={{ color: "var(--color-text-muted)" }}>
        {value.toLocaleString()}
      </span>
      {" "}{label}
    </>
  );
}

function Sep() {
  return <span className="mx-2">·</span>;
}
