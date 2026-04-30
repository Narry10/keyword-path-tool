import { Col, Empty, Row, Tabs, Typography } from 'antd';
import { useState } from 'react';
import type { TabsProps } from 'antd';
import { AdGroupPromptDialog } from '../components/common/AdGroupPromptDialog';
import { CopyToolbar } from '../components/common/CopyToolbar';
import { PageHeader } from '../components/common/PageHeader';
import { StatsGrid } from '../components/common/StatsGrid';
import { UserPathHistory } from '../components/common/UserPathHistory';
import { KeywordFilters } from '../components/filters/KeywordFilters';
import { PathGroups } from '../components/groups/PathGroups';
import { RankGroups } from '../components/groups/RankGroups';
import { JsonInputPanel } from '../components/input/JsonInputPanel';
import { KeywordTable } from '../components/tables/KeywordTable';
import { useKeywordWorkbench } from '../features/keywords/hooks/useKeywordWorkbench';

export function DashboardPage() {
  const workbench = useKeywordWorkbench();
  const [isAdGroupDialogOpen, setIsAdGroupDialogOpen] = useState(false);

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

      <div className="dashboard-layout">
        <aside className="project-sidebar">
          <UserPathHistory
            onLoadProject={workbench.loadProject}
            onDeleteProject={workbench.deleteProject}
          />
        </aside>

        <section className="workspace-panel">
          <div className="workspace-title-row">
            <div>
              <Typography.Title level={2} className="workspace-title">
                Keyword extraction
              </Typography.Title>
              <Typography.Text type="secondary">
                Parse raw API responses into project keyword lists grouped by rank and path.
              </Typography.Text>
            </div>
          </div>

          <div className="workspace-stack">
            <StatsGrid
              parsed={workbench.parsed}
              filteredCount={workbench.filteredKeywords.length}
            />

            <Row gutter={[16, 16]} align="stretch">
              <Col xs={24}>
                <JsonInputPanel
                  projectName={workbench.projectName}
                  value={workbench.rawInput}
                  onProjectNameChange={workbench.setProjectName}
                  onChange={workbench.setRawInput}
                  onParse={workbench.parseInput}
                  onSaveProject={workbench.saveProject}
                  onClear={workbench.clearInput}
                  onLoadSample={workbench.loadSample}
                  onCopyInput={workbench.copyInput}
                  saveOption={workbench.saveOption}
                  onSaveOptionChange={workbench.setSaveOption}
                  canSave={Boolean(workbench.parsed)}
                />
              </Col>
            </Row>

            <KeywordFilters
              filters={workbench.filters}
              paths={workbench.parsed?.paths ?? []}
              languages={workbench.languages}
              onChange={workbench.setFilters}
            />

            <CopyToolbar
              filteredCount={workbench.filteredKeywords.length}
              onCopyFiltered={workbench.copyFiltered}
              onCopyGroupedSheets={workbench.copyGroupedSheets}
              onOpenAdGroupPrompt={() => setIsAdGroupDialogOpen(true)}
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
          </div>
        </section>
      </div>
      <AdGroupPromptDialog
        open={isAdGroupDialogOpen}
        keywords={workbench.parsed?.keywords ?? []}
        onClose={() => setIsAdGroupDialogOpen(false)}
        onCopy={workbench.copyAdGroupPrompt}
      />
    </main>
  );
}
