import { MenuOutlined, SearchOutlined, YoutubeFilled } from '@ant-design/icons';
import { Button, Input, Space, Typography } from 'antd';
import { AuthStatus } from '../auth/AuthStatus';

export function PageHeader() {
  return (
    <header className="page-header">
      <Space size={12} align="center" className="brand-area">
        <Button className="menu-button" type="text" icon={<MenuOutlined />} />
        <div className="brand-mark">
          <YoutubeFilled />
        </div>
        <div>
          <Typography.Title level={3} className="page-title">
            Keyword Workbench
          </Typography.Title>
        </div>
      </Space>
      <div className="header-search">
        <Input
          readOnly
          prefix={<SearchOutlined />}
          value="Paste API JSON, parse projects, copy keyword exports"
        />
      </div>
      <AuthStatus />
    </header>
  );
}
