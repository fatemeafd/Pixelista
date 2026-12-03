import { members } from "../data/members";
import type { ProjectFilterValues } from "../utils/filterProjects";
import "./ProjectFilters.css";

type ProjectFiltersProps = {
  filters: ProjectFilterValues;
  tags: string[];
  onChange: (filters: ProjectFilterValues) => void;
};

function ProjectFilters({ filters, tags, onChange }: ProjectFiltersProps) {
  const hasActiveFilters = Boolean(filters.q || filters.member || filters.tag);

  return (
    <section className="project-filters" aria-label="فیلتر پروژه‌ها">
      <div className="project-filters__field">
        <label htmlFor="project-search">جستجو</label>
        <input
          id="project-search"
          type="search"
          dir="auto"
          value={filters.q}
          placeholder="نام پروژه، عضو تیم یا تکنولوژی…"
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
        />
      </div>
      <div className="project-filters__field">
        <label htmlFor="project-member">عضو تیم</label>
        <select
          id="project-member"
          value={filters.member}
          onChange={(e) => onChange({ ...filters, member: e.target.value })}
        >
          <option value="">همه اعضا</option>
          {filters.member &&
            !members.some((member) => member.slug === filters.member) && (
              <option value={filters.member}>
                عضو نامعتبر: {filters.member}
              </option>
            )}
          {members.map((member) => (
            <option key={member.slug} value={member.slug}>
              {member.name}
            </option>
          ))}
        </select>
      </div>
      <div className="project-filters__field">
        <label htmlFor="project-tag">برچسب</label>
        <select
          id="project-tag"
          value={filters.tag}
          onChange={(e) => onChange({ ...filters, tag: e.target.value })}
        >
          <option value="">همه برچسب‌ها</option>
          {filters.tag && !tags.includes(filters.tag) && (
            <option value={filters.tag}>برچسب نامعتبر: {filters.tag}</option>
          )}
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        className="project-filters__clear"
        disabled={!hasActiveFilters}
        onClick={() => onChange({ q: "", member: "", tag: "" })}
      >
        پاک کردن فیلترها
      </button>
    </section>
  );
}

export default ProjectFilters;
