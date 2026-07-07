import type { CompanyGroup } from '../../data/experience';

export function CompanyExperience({ group }: { group: CompanyGroup }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/15 text-2xl">
        {group.logo}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-display text-lg font-bold text-white">{group.company}</span>
          <span className="text-sm text-white/75">· {group.totalDuration}</span>
        </div>
        <p className="mt-1 text-sm text-white/75">{group.location}</p>

        <div className="relative mt-5 flex flex-col gap-6 border-l-2 border-white/25 pl-6">
          {group.roles.map((role) => (
            <div key={role.title} className="relative">
              <span className="absolute -left-[27px] top-2 h-2.5 w-2.5 rounded-full bg-white/70" />
              <span className="font-display font-semibold text-white">{role.title}</span>
              <p className="mt-1 text-sm text-white/75">{role.employmentType}</p>
              <p className="text-sm text-white/65">
                {role.period} · {role.duration}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm text-white/75">🐍 {group.skills}</p>
      </div>
    </div>
  );
}
