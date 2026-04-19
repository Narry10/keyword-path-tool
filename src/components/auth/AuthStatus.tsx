import { GoogleOutlined, LogoutOutlined } from '@ant-design/icons';
import { Avatar, Button, Skeleton, Space, Typography } from 'antd';
import { useAuth } from '../../app/providers/authContext';

export function AuthStatus() {
  const { user, isLoading, loginWithGoogle, logout } = useAuth();

  if (isLoading) {
    return <Skeleton.Button active size="large" />;
  }

  if (!user) {
    return (
      <Button icon={<GoogleOutlined />} type="primary" onClick={loginWithGoogle}>
        Login with Google
      </Button>
    );
  }

  return (
    <Space size={12} align="center">
      <Avatar src={user.avatarUrl} alt={user.name ?? user.email ?? 'User'} />
      <div className="auth-user">
        <Typography.Text strong>{user.name ?? 'Signed in'}</Typography.Text>
        <Typography.Text type="secondary">{user.email}</Typography.Text>
      </div>
      <Button icon={<LogoutOutlined />} onClick={logout}>
        Logout
      </Button>
    </Space>
  );
}
