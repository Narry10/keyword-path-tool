import { BarChartOutlined } from '@ant-design/icons';
import { Space, Typography } from 'antd';
import { AuthStatus } from '../auth/AuthStatus';

export function PageHeader() {
  return (
    <header className="page-header">
      <Space size={14} align="center">
        <div className="brand-mark">
          <BarChartOutlined />
        </div>
        <div>
          <Typography.Title level={2} className="page-title">
            Keyword Rank Workbench
          </Typography.Title>
          <Typography.Text type="secondary">
            Paste API JSON, inspect keywords by rank and path, copy clean exports.
          </Typography.Text>
        </div>
      </Space>
      <AuthStatus />
    </header>
  );
}
