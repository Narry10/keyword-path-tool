import {
  ClearOutlined,
  CopyOutlined,
  FileTextOutlined,
  PlayCircleOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import { Button, Card, Input, Radio, Space, Typography } from 'antd';
import { SAVE_OPTIONS } from '../../constants/keyword';
import type { SaveOption } from '../../constants/keyword';

type JsonInputPanelProps = {
  projectName: string;
  value: string;
  onProjectNameChange: (value: string) => void;
  onChange: (value: string) => void;
  onParse: () => void;
  onSaveProject: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  onCopyInput: () => void;
  saveOption: SaveOption;
  onSaveOptionChange: (value: SaveOption) => void;
  canSave: boolean;
};

export function JsonInputPanel({
  projectName,
  value,
  onProjectNameChange,
  onChange,
  onParse,
  onSaveProject,
  onClear,
  onLoadSample,
  onCopyInput,
  saveOption,
  onSaveOptionChange,
  canSave,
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
            Used only when saving the parsed result as a project.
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
      <div className="project-name-row save-mode-row">
        <div>
          <Typography.Text strong>Save mode</Typography.Text>
          <Typography.Paragraph type="secondary" className="field-help">
            Save is a separate action after parsing.
          </Typography.Paragraph>
        </div>
        <Space wrap>
          <Radio.Group
            optionType="button"
            buttonStyle="solid"
            value={saveOption}
            onChange={(event) => onSaveOptionChange(event.target.value)}
            options={SAVE_OPTIONS}
          />
          <Button icon={<SaveOutlined />} disabled={!canSave} onClick={onSaveProject}>
            Save project
          </Button>
        </Space>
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
