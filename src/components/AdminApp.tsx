import { Keystatic } from '@keystatic/core/ui';
import config from '../../keystatic.config';

export default function AdminApp() {
  return <Keystatic config={config} />;
}
