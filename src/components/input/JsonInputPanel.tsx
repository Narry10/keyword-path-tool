import { ClearOutlined, CopyOutlined, FileTextOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { Button, Card, Input, Space, Typography } from 'antd';

type JsonInputPanelProps = {
  projectName: string;
  value: string;
  onProjectNameChange: (value: string) => void;
  onChange: (value: string) => void;
  onParse: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  onCopyInput: () => void;
};

export function JsonInputPanel({
  projectName,
  value,
  onProjectNameChange,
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
      <div className="project-name-row">
        <div>
          <Typography.Text strong>Project name</Typography.Text>
          <Typography.Paragraph type="secondary" className="field-help">
            One extract creates one project. Detected paths stay inside that project for future comparison.
          </Typography.Paragraph>
        </div>
        <Input
          value={projectName}
          onChange={(event) => onProjectNameChange(event.target.value)}
          placeholder="Example: Dog Translator US - April"
          maxLength={80}
          showCount
        />
      </div>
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
