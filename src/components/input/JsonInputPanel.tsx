import { ClearOutlined, CopyOutlined, FileTextOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { Button, Card, Input, Space, Typography } from 'antd';

type JsonInputPanelProps = {
  value: string;
  onChange: (value: string) => void;
  onParse: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  onCopyInput: () => void;
};

export function JsonInputPanel({
  value,
  onChange,
  onParse,
  onClear,
  onLoadSample,
  onCopyInput,
}: JsonInputPanelProps) {
  return (
    <Card
      title="Raw API JSON"
      extra={
        <Space wrap>
          <Button icon={<FileTextOutlined />} onClick={onLoadSample}>
            Load sample
          </Button>
          <Button icon={<CopyOutlined />} onClick={onCopyInput}>
            Copy input
          </Button>
          <Button icon={<ClearOutlined />} onClick={onClear}>
            Clear
          </Button>
          <Button icon={<PlayCircleOutlined />} type="primary" onClick={onParse}>
            Parse
          </Button>
        </Space>
      }
    >
      <Typography.Text type="secondary">
        Expected shape: root object with keyword rows at <Typography.Text code>data.data</Typography.Text>.
      </Typography.Text>
      <Input.TextArea
        className="json-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder='{"success":true,"status":200,"data":{"count":6167,"data":[...]}}'
        spellCheck={false}
      />
    </Card>
  );
}
