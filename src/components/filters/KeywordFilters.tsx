import { SearchOutlined } from '@ant-design/icons';
import { Card, Input, Segmented, Select, Typography } from 'antd';
import { ALL_LANGUAGES, ALL_PATHS, RANK_PRESETS } from '../../constants/keyword';
import type { FilterState } from '../../features/keywords/types/keyword';
import { getLanguageLabel } from '../../features/keywords/utils/detectLanguage';

type KeywordFiltersProps = {
  filters: FilterState;
  paths: string[];
  languages: Array<{ code: string; name: string }>;
  onChange: (filters: FilterState) => void;
};

export function KeywordFilters({ filters, paths, languages, onChange }: KeywordFiltersProps) {
  const setFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const setRankPreset = (value: FilterState['rankPreset']) => {
    const preset = RANK_PRESETS.find((item) => item.value === value);

    if (!preset) {
      return;
    }

    onChange({
      ...filters,
      rankPreset: value,
      rankFrom: preset.rankFrom,
      rankTo: preset.rankTo,
    });
  };

  const languageOptions = [
    { label: 'English (eng)', value: 'eng' },
    { label: 'All Languages', value: ALL_LANGUAGES },
    ...languages
      .filter((language) => language.code !== 'eng')
      .map((language) => ({
        label: getLanguageLabel(language.code, language.name),
        value: language.code,
      })),
  ];

  return (
    <Card title="Filters">
      <div className="filter-panel">
        <div className="filter-primary-row">
          <div className="filter-field">
            <Typography.Text strong>Path</Typography.Text>
            <Select
              className="full-width"
              value={filters.path}
              onChange={(value) => setFilter('path', value)}
              options={[
                { label: 'All Paths', value: ALL_PATHS },
                ...paths.map((path) => ({ label: path, value: path })),
              ]}
            />
          </div>

          <div className="filter-field">
            <Typography.Text strong>Language</Typography.Text>
            <Select
              className="full-width"
              value={filters.language}
              onChange={(value) => setFilter('language', value)}
              options={languageOptions}
            />
          </div>

          <div className="filter-field">
            <Typography.Text strong>Search</Typography.Text>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              value={filters.search}
              placeholder="Filter keyword text"
              onChange={(event) => setFilter('search', event.target.value)}
            />
          </div>
        </div>

        <div className="filter-rank-row">
          <Typography.Text strong>Rank distribution</Typography.Text>
          <Segmented
            className="rank-range-segmented"
            value={filters.rankPreset}
            onChange={(value) => setRankPreset(value as FilterState['rankPreset'])}
            options={RANK_PRESETS.map((preset) => ({ label: preset.label, value: preset.value }))}
          />
        </div>
      </div>
    </Card>
  );
}
