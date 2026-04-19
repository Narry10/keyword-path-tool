import { GoogleOutlined, LockOutlined } from '@ant-design/icons';
import { Button, Card, Skeleton, Space, Typography } from 'antd';
import type { ReactNode } from 'react';
import { useAuth } from '../../app/providers/authContext';
import { PageHeader } from '../common/PageHeader';

export function AuthGate({ children }: { children: ReactNode }) {
  const { user, isLoading, loginWithGoogle } = useAuth();

  if (isLoading) {
    return (
      <main className="app-shell">
        <PageHeader />
        <Card className="auth-gate-card">
          <Skeleton active paragraph={{ rows: 4 }} />
        </Card>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="app-shell">
        <PageHeader />
        <section className="auth-gate">
          <Card className="auth-gate-card">
            <Space direction="vertical" size={18} className="full-width">
              <div className="auth-gate-icon">
                <LockOutlined />
              </div>
              <div>
                <Typography.Title level={2}>Login required</Typography.Title>
                <Typography.Paragraph type="secondary">
                  Sign in to parse keyword data, copy exports, and keep your path history synced.
                </Typography.Paragraph>
              </div>
              <Button
                icon={<GoogleOutlined />}
                type="primary"
                size="large"
                onClick={loginWithGoogle}
              >
                Continue with Google
              </Button>
            </Space>
          </Card>
        </section>
      </main>
    );
  }

  return children;
}
