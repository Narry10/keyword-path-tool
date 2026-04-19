import { Col, Empty, Row, Tabs } from 'antd';
import type { TabsProps } from 'antd';
import { CopyToolbar } from '../components/common/CopyToolbar';
import { PageHeader } from '../components/common/PageHeader';
import { StatsGrid } from '../components/common/StatsGrid';
import { KeywordFilters } from '../components/filters/KeywordFilters';
import { PathGroups } from '../components/groups/PathGroups';
import { RankGroups } from '../components/groups/RankGroups';
import { JsonInputPanel } from '../components/input/JsonInputPanel';
import { KeywordTable } from '../components/tables/KeywordTable';
import { useKeywordWorkbench } from '../features/keywords/hooks/useKeywordWorkbench';

export function DashboardPage() {
  const workbench = useKeywordWorkbench();

  const outputTabs: TabsProps['items'] = [
    {
      key: 'table',
      label: 'Flat table',
      children: (
        <KeywordTable
          items={workbench.filteredKeywords}
          onCopyKeyword={workbench.copyKeyword}
        />
      ),
    },
    {
      key: 'rank',
      label: 'Grouped by rank',
      children: (
        <RankGroups
          groups={workbench.rankGroups}
          onCopyRank={workbench.copyRank}
        />
      ),
    },
    {
      key: 'path',
      label: 'Grouped by path',
      children: (
        <PathGroups
          groups={workbench.pathGroups}
          onCopyPath={workbench.copyPath}
        />
      ),
    },
  ];

  return (
    <main className="app-shell">
      <PageHeader />

      <section className="hero-strip">
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
          alt=""
          aria-hidden="true"
        />
      </section>

      <Row gutter={[16, 16]} align="stretch">
        <Col xs={24} lg={15}>
          <JsonInputPanel
            value={workbench.rawInput}
            onChange={workbench.setRawInput}
            onParse={workbench.parseInput}
            onClear={workbench.clearInput}
            onLoadSample={workbench.loadSample}
            onCopyInput={workbench.copyInput}
          />
        </Col>
        <Col xs={24} lg={9}>
          <StatsGrid
            parsed={workbench.parsed}
            filteredCount={workbench.filteredKeywords.length}
          />
        </Col>
      </Row>

      <KeywordFilters
        filters={workbench.filters}
        paths={workbench.parsed?.paths ?? []}
        onChange={workbench.setFilters}
      />

      <CopyToolbar
        filteredCount={workbench.filteredKeywords.length}
        onCopyFiltered={workbench.copyFiltered}
        onCopyGroupedSheets={workbench.copyGroupedSheets}
      />

      <section className="output-section">
        {workbench.parsed ? (
          <Tabs defaultActiveKey="table" items={outputTabs} />
        ) : (
          <Empty
            className="empty-state"
            description="Paste JSON or load the sample, then parse to generate keyword groups."
          />
        )}
      </section>
    </main>
  );
}
