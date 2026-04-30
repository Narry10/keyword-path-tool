import { CopyOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Select, Space, Typography } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { ALL_LANGUAGES, DEFAULT_LANGUAGE } from '../../constants/keyword';
import { formatAdGroupPrompt } from '../../lib/clipboard';
import type { KeywordItem } from '../../features/keywords/types/keyword';
import { getLanguageLabel } from '../../features/keywords/utils/detectLanguage';

type AdGroupPromptDialogProps = {
  open: boolean;
  keywords: KeywordItem[];
  onClose: () => void;
  onCopy: (value: string) => Promise<void>;
};

export function AdGroupPromptDialog({
  open,
  keywords,
  onClose,
  onCopy,
}: AdGroupPromptDialogProps) {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [draft, setDraft] = useState('');
  const [isCopying, setIsCopying] = useState(false);
  const languages = useMemo(
    () =>
      Array.from(
        new Map(
          keywords.map((item) => [
            item.languageCode,
            { code: item.languageCode, name: item.languageName },
          ]),
        ).values(),
      ).sort((a, b) => a.name.localeCompare(b.name)),
    [keywords],
  );
  const selectedKeywords = useMemo(
    () =>
      language === ALL_LANGUAGES
        ? keywords
        : keywords.filter((item) => item.languageCode === language),
    [keywords, language],
  );
  const languageOptions = [
    { label: 'English (eng)', value: DEFAULT_LANGUAGE },
    { label: 'All Languages', value: ALL_LANGUAGES },
    ...languages
      .filter((item) => item.code !== DEFAULT_LANGUAGE)
      .map((item) => ({
        label: getLanguageLabel(item.code, item.name),
        value: item.code,
      })),
  ];

  useEffect(() => {
    if (open) {
      setDraft(formatAdGroupPrompt(selectedKeywords));
    }
  }, [open, selectedKeywords]);

  const handleCopy = async () => {
    setIsCopying(true);

    try {
      await onCopy(draft);
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <Modal
      open={open}
      title="UA Ad Group Prompt"
      width="min(1200px, calc(100vw - 48px))"
      className="ad-group-prompt-modal"
      onCancel={onClose}
      footer={
        <Space>
          <Button onClick={onClose}>Close</Button>
          <Button icon={<CopyOutlined />} type="primary" loading={isCopying} onClick={handleCopy}>
            Copy
          </Button>
        </Space>
      }
    >
      <Space direction="vertical" size={12} className="full-width">
        <div className="ad-group-dialog-toolbar">
          <Typography.Text type="secondary">
            Editable prompt built from {selectedKeywords.length} keywords in rank 1-200.
          </Typography.Text>
          <Select
            value={language}
            onChange={setLanguage}
            options={languageOptions}
          />
        </div>
        <Input.TextArea
          className="ad-group-prompt-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          spellCheck={false}
        />
      </Space>
    </Modal>
  );
}
