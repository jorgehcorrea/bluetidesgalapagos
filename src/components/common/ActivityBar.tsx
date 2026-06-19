const ACTIVITY_CONFIG: Record<string, { color: string; label: string }> = {
  hiking: { color: 'bg-sage', label: 'Hiking' },
  snorkeling: { color: 'bg-ocean', label: 'Snorkeling' },
  kayaking: { color: 'bg-ocean-light', label: 'Kayaking' },
  diving: { color: 'bg-ocean-dark', label: 'Diving' },
};

interface ActivityBarProps {
  activities: Record<string, number | undefined>;
  showLabels?: boolean;
}

export default function ActivityBar({ activities, showLabels = false }: ActivityBarProps) {
  const entries = Object.entries(activities)
    .filter(([, v]) => v !== undefined && v > 0)
    .sort(([, a], [, b]) => (b as number) - (a as number)) as [string, number][];

  if (entries.length === 0) return null;

  return (
    <div className="space-y-1">
      <div className="flex h-2 rounded-full overflow-hidden bg-gray-100">
        {entries.map(([key, value]) => (
          <div
            key={key}
            className={`${ACTIVITY_CONFIG[key]?.color || 'bg-gray-400'} transition-all`}
            style={{ width: `${value}%` }}
          />
        ))}
      </div>
      {showLabels && (
        <div className="flex flex-wrap gap-3 mt-2">
          {entries.map(([key, value]) => (
            <div key={key} className="flex items-center gap-1.5 text-sm text-gray-600">
              <span className={`w-2.5 h-2.5 rounded-full ${ACTIVITY_CONFIG[key]?.color || 'bg-gray-400'}`} />
              <span>{ACTIVITY_CONFIG[key]?.label || key}</span>
              <span className="text-gray-400">{value}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
