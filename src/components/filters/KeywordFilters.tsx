import { SearchOutlined } from '@ant-design/icons';
import { Card, Col, Input, Row, Select, Space, Switch, Typography } from 'antd';
import { ALL_PATHS, RANK_OPTIONS } from '../../constants/keyword';
import type { FilterState } from '../../features/keywords/types/keyword';

type KeywordFiltersProps = {
  filters: FilterState;
  paths: string[];
  onChange: (filters: FilterState) => void;
};

export function KeywordFilters({ filters, paths, onChange }: KeywordFiltersProps) {
  const setFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <Card title="Filters">
      <Row gutter={[12, 12]} align="middle">
        <Col xs={24} md={8}>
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
        </Col>
        <Col xs={12} md={4}>
          <Typography.Text strong>Rank From</Typography.Text>
          <Select
            className="full-width"
            value={filters.rankFrom}
            onChange={(value) => setFilter('rankFrom', value)}
            options={RANK_OPTIONS.map((rank) => ({ label: rank, value: rank }))}
          />
        </Col>
        <Col xs={12} md={4}>
          <Typography.Text strong>Rank To</Typography.Text>
          <Select
            className="full-width"
            value={filters.rankTo}
            onChange={(value) => setFilter('rankTo', value)}
            options={RANK_OPTIONS.map((rank) => ({ label: rank, value: rank }))}
          />
        </Col>
        <Col xs={24} md={6}>
          <Typography.Text strong>Search</Typography.Text>
          <Input
            allowClear
            prefix={<SearchOutlined />}
            value={filters.search}
            placeholder="Filter keyword text"
            onChange={(event) => setFilter('search', event.target.value)}
          />
        </Col>
        <Col xs={24} md={2}>
          <Space direction="vertical" size={2}>
            <Typography.Text strong>1-10</Typography.Text>
            <Switch
              checked={filters.rankOneToTenOnly}
              onChange={(checked) => setFilter('rankOneToTenOnly', checked)}
            />
          </Space>
        </Col>
      </Row>
    </Card>
  );
}
