import { DeleteOutlined, FolderOpenOutlined, HistoryOutlined } from '@ant-design/icons';
import { Button, Card, Empty, List, Popconfirm, Skeleton, Space, Tag, Typography } from 'antd';
import { useState } from 'react';
import { useUserPathHistory } from '../../features/keywords/hooks/useUserPathHistory';
import type { UserProjectItem } from '../../features/keywords/types/history';

type UserPathHistoryProps = {
  onLoadProject: (project: UserProjectItem) => Promise<void>;
  onDeleteProject: (project: UserProjectItem) => Promise<void>;
};

export function UserPathHistory({ onLoadProject, onDeleteProject }: UserPathHistoryProps) {
  const { items, isLoading } = useUserPathHistory();
  const [loadingProjectId, setLoadingProjectId] = useState<string | null>(null);
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);

  const handleLoadProject = async (project: UserProjectItem) => {
    setLoadingProjectId(project.id);

    try {
      await onLoadProject(project);
    } finally {
      setLoadingProjectId(null);
    }
  };

  const handleDeleteProject = async (project: UserProjectItem) => {
    setDeletingProjectId(project.id);

    try {
      await onDeleteProject(project);
    } finally {
      setDeletingProjectId(null);
    }
  };

  return (
    <Card
      title={
        <Space>
          <HistoryOutlined />
          Projects
        </Space>
      }
    >
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 4 }} />
      ) : items.length > 0 ? (
        <List
          size="small"
          dataSource={items}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Button
                  key="load"
                  size="small"
                  type="primary"
                  icon={<FolderOpenOutlined />}
                  loading={loadingProjectId === item.id}
                  onClick={() => void handleLoadProject(item)}
                >
                  Load
                </Button>,
                <Popconfirm
                  key="delete"
                  title="Delete project?"
                  description="This removes the saved keyword list for this project."
                  okText="Delete"
                  cancelText="Cancel"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => void handleDeleteProject(item)}
                >
                  <Button
                    danger
                    size="small"
                    icon={<DeleteOutlined />}
                    loading={deletingProjectId === item.id}
                  />
                </Popconfirm>,
              ]}
            >
              <Space direction="vertical" size={2} className="full-width">
                <Typography.Text ellipsis title={item.path} strong>
                  {item.name}
                </Typography.Text>
                <Space wrap>
                  <Tag className="project-name-tag">{item.projectName}</Tag>
                  <Tag color={item.storageMode === 'local' ? 'blue' : 'green'}>
                    {item.storageMode === 'local' ? 'Local' : 'Firebase'}
                  </Tag>
                  <Tag>{item.pathCount} paths</Tag>
                  <Tag>{item.keywordCount} keywords</Tag>
                  <Tag>{item.rankCount} ranks</Tag>
                  <Typography.Text type="secondary">
                    {formatSeenAt(item.lastSeenAt)}
                  </Typography.Text>
                </Space>
              </Space>
            </List.Item>
          )}
        />
      ) : (
        <Empty description="Parse keyword JSON to create projects." />
      )}
    </Card>
  );
}

function formatSeenAt(value: Date | null) {
  if (!value) {
    return 'Syncing';
  }

  return value.toLocaleString();
}
