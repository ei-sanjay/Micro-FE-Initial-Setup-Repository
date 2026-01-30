import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import '@/styles/index.scss';
import type { PageType, Theme } from '@/types/enum';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

const config = {
  token: import.meta.env.VITE_API_TOKEN,
  appId: import.meta.env.VITE_APP_ID,
  tenantId: import.meta.env.VITE_TENANT_ID,
  appVersion: import.meta.env.VITE_API_APP_VERSION,
  theme: import.meta.env.VITE_THEME,
  orgId: import.meta.env.VITE_ORG_ID,
  pageId: import.meta.env.VITE_PAGE_ID,
};

createRoot(rootElement).render(
  <StrictMode>
    <App
      token={config.token}
      appId={config.appId}
      theme={config.theme as Theme}
      orgId={config.orgId}
      pageId={config.pageId as PageType}
      tenantId={config.tenantId}
      appVersion={config.appVersion}
    />
  </StrictMode>
);
