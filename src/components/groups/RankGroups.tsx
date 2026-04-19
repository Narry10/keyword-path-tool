import { CopyOutlined } from '@ant-design/icons';
import { Button, Collapse, Dropdown, Empty, Space, Tag, Typography } from 'antd';
import type { MenuProps } from 'antd';
import type { CopyFormat, RankGroup } from '../../features/keywords/types/keyword';

type RankGroupsProps = {
  groups: RankGroup[];
  onCopyRank: (group: RankGroup, format: CopyFormat) => void;
};

const copyItems: MenuProps['items'] = [
  { key: 'comma', label: 'Copy comma-separated' },
  { key: 'lines', label: 'Copy line-break list' },
  { key: 'tsv', label: 'Copy TSV' },
];

export function RankGroups({ groups, onCopyRank }: RankGroupsProps) {
  if (groups.length === 0) {
    return <Empty description="No rank groups match the current filters." />;
  }

  return (
    <Collapse
      defaultActiveKey={groups.slice(0, 3).map((group) => String(group.rank))}
      items={groups.map((group) => ({
        key: String(group.rank),
        label: (
          <Space>
            <Typography.Text strong>Rank {group.rank}</Typography.Text>
            <Tag color="green">{group.count} keywords</Tag>
          </Space>
        ),
        extra: (
          <Dropdown
            trigger={['click']}
            menu={{
              items: copyItems,
              onClick: ({ key, domEvent }) => {
                domEvent.stopPropagation();
                onCopyRank(group, key as CopyFormat);
              },
            }}
          >
            <Button
              size="small"
              icon={<CopyOutlined />}
              onClick={(event) => event.stopPropagation()}
            >
              Copy
            </Button>
          </Dropdown>
        ),
        children: (
          <Typography.Paragraph className="keyword-block">
            {group.keywords.map((item) => item.keyword).join(', ')}
          </Typography.Paragraph>
        ),
      }))}
    />
  );
}
