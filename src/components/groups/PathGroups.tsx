import { CopyOutlined } from '@ant-design/icons';
import { Button, Collapse, Dropdown, Empty, Space, Tag, Typography } from 'antd';
import type { MenuProps } from 'antd';
import type { CopyFormat, PathGroup } from '../../features/keywords/types/keyword';

type PathGroupsProps = {
  groups: PathGroup[];
  onCopyPath: (group: PathGroup, format: CopyFormat) => void;
};

const copyItems: MenuProps['items'] = [
  { key: 'comma', label: 'Copy comma-separated' },
  { key: 'lines', label: 'Copy line-break list' },
  { key: 'tsv', label: 'Copy TSV' },
];

export function PathGroups({ groups, onCopyPath }: PathGroupsProps) {
  if (groups.length === 0) {
    return <Empty description="No path groups match the current filters." />;
  }

  return (
    <Collapse
      defaultActiveKey={groups.slice(0, 2).map((group) => group.path)}
      items={groups.map((group) => ({
        key: group.path,
        label: (
          <Space>
            <Typography.Text strong>{group.path}</Typography.Text>
            <Tag color="geekblue">{group.count} keywords</Tag>
          </Space>
        ),
        extra: (
          <Dropdown
            trigger={['click']}
            menu={{
              items: copyItems,
              onClick: ({ key, domEvent }) => {
                domEvent.stopPropagation();
                onCopyPath(group, key as CopyFormat);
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
          <Space direction="vertical" size={12} className="full-width">
            {group.ranks.map((rankGroup) => (
              <div className="path-rank-row" key={`${group.path}-${rankGroup.rank}`}>
                <Space>
                  <Tag color="cyan">Rank {rankGroup.rank}</Tag>
                  <Typography.Text type="secondary">{rankGroup.count}</Typography.Text>
                </Space>
                <Typography.Paragraph className="keyword-block compact">
                  {rankGroup.keywords.map((item) => item.keyword).join(', ')}
                </Typography.Paragraph>
              </div>
            ))}
          </Space>
        ),
      }))}
    />
  );
}
