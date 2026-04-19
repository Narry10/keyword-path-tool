import { Card, Col, Row, Statistic } from 'antd';
import type { ParsedPayload } from '../../features/keywords/types/keyword';

type StatsGridProps = {
  parsed: ParsedPayload | null;
  filteredCount: number;
};

export function StatsGrid({ parsed, filteredCount }: StatsGridProps) {
  return (
    <Row gutter={[12, 12]}>
      <Col xs={12} md={6} lg={12} xl={6}>
        <Card>
          <Statistic title="Payload Count" value={parsed?.count ?? 0} />
        </Card>
      </Col>
      <Col xs={12} md={6} lg={12} xl={6}>
        <Card>
          <Statistic title="Valid Keywords" value={parsed?.keywords.length ?? 0} />
        </Card>
      </Col>
      <Col xs={12} md={6} lg={12} xl={6}>
        <Card>
          <Statistic title="Filtered" value={filteredCount} />
        </Card>
      </Col>
      <Col xs={12} md={6} lg={12} xl={6}>
        <Card>
          <Statistic title="Paths" value={parsed?.paths.length ?? 0} />
        </Card>
      </Col>
    </Row>
  );
}
