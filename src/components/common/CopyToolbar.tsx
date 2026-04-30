import { CopyOutlined, DeploymentUnitOutlined, TableOutlined } from '@ant-design/icons';
import { Button, Card, Dropdown, Space, Typography } from 'antd';
import type { MenuProps } from 'antd';
import type { CopyFormat } from '../../features/keywords/types/keyword';

type CopyToolbarProps = {
  filteredCount: number;
  onCopyFiltered: (format: CopyFormat) => void;
  onCopyGroupedSheets: () => void;
  onOpenAdGroupPrompt: () => void;
};

const copyItems: MenuProps['items'] = [
  { key: 'comma', label: 'Comma-separated' },
  { key: 'lines', label: 'Line-break list' },
  { key: 'tsv', label: 'TSV for Sheets' },
];

export function CopyToolbar({
  filteredCount,
  onCopyFiltered,
  onCopyGroupedSheets,
  onOpenAdGroupPrompt,
}: CopyToolbarProps) {
  return (
    <Card>
      <div className="copy-toolbar">
        <Typography.Text strong>{filteredCount} filtered keywords ready</Typography.Text>
        <Space wrap>
          <Button icon={<DeploymentUnitOutlined />} type="primary" onClick={onOpenAdGroupPrompt}>
            Copy UA Ad Group
          </Button>
          <Dropdown
            menu={{
              items: copyItems,
              onClick: ({ key }) => onCopyFiltered(key as CopyFormat),
            }}
          >
            <Button icon={<CopyOutlined />}>
              Copy filtered
            </Button>
          </Dropdown>
          <Button icon={<TableOutlined />} onClick={onCopyGroupedSheets}>
            Copy grouped TSV
          </Button>
        </Space>
      </div>
    </Card>
  );
}
