import React from 'react';
import {
  Activity,
  Calculator,
  ClipboardCheck,
  FileText,
  Folder,
  ShieldCheck,
} from 'lucide-react';
import type { ToolIconKind } from '../data/tools';

export interface ToolIconProps {
  kind: ToolIconKind;
  size?: number;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ kind, size = 20 }) => {
  const props = { size, strokeWidth: 1.7 };
  switch (kind) {
    case 'folder':
      return <Folder {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'check':
      return <ClipboardCheck {...props} />;
    case 'calc':
      return <Calculator {...props} />;
    case 'doc':
      return <FileText {...props} />;
    case 'activity':
      return <Activity {...props} />;
  }
};
