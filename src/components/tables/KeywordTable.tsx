import { CopyOutlined } from '@ant-design/icons';
import { Button, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { KeywordItem } from '../../features/keywords/types/keyword';
import { getLanguageLabel } from '../../features/keywords/utils/detectLanguage';

type KeywordTableProps = {
  items: KeywordItem[];
  onCopyKeyword: (item: KeywordItem) => void;
};

export function KeywordTable({ items, onCopyKeyword }: KeywordTableProps) {
  const columns: ColumnsType<KeywordItem> = [
    {
      title: 'Keyword',
      dataIndex: 'keyword',
      key: 'keyword',
      render: (value: string) => <Typography.Text copyable={false}>{value}</Typography.Text>,
      sorter: (a, b) => a.keyword.localeCompare(b.keyword),
    },
    {
      title: 'Rank',
      dataIndex: 'rank',
      key: 'rank',
      width: 96,
      render: (rank: number) => <Tag color="cyan">{rank}</Tag>,
      sorter: (a, b) => a.rank - b.rank,
    },
    {
      title: 'Path',
      dataIndex: 'path',
      key: 'path',
      ellipsis: true,
      sorter: (a, b) => a.path.localeCompare(b.path),
    },
    {
      title: 'Language',
      dataIndex: 'languageCode',
      key: 'language',
      width: 160,
      render: (_, item) => (
        <Tag>{getLanguageLabel(item.languageCode, item.languageName)}</Tag>
      ),
      sorter: (a, b) => a.languageName.localeCompare(b.languageName),
    },
    {
      title: 'Diff',
      dataIndex: 'diff',
      key: 'diff',
      width: 96,
      render: (diff: number | null) => diff ?? '-',
      sorter: (a, b) => (a.diff ?? Number.NEGATIVE_INFINITY) - (b.diff ?? Number.NEGATIVE_INFINITY),
    },
    {
      title: 'Action',
      key: 'action',
      width: 120,
      render: (_, item) => (
        <Button size="small" icon={<CopyOutlined />} onClick={() => onCopyKeyword(item)}>
          Copy
        </Button>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={items}
      size="middle"
      pagination={{
        defaultPageSize: 500,
        pageSizeOptions: [50, 100, 250, 500],
        showSizeChanger: true,
      }}
      scroll={{ x: 980 }}
    />
  );
}
