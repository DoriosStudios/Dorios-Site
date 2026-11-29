import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import BlogSidebar from '@theme/BlogSidebar';
import DoriosMarketingShell from '../../components/DoriosMarketingShell';
import {useSiteI18n} from '../../i18n/site';

export default function BlogLayout({sidebar, toc, children, ...layoutProps}) {
  const hasSidebar = Boolean(sidebar?.items.length);
  const {t} = useSiteI18n();
  const {pathname} = useLocation();
  const blogIndex = useBaseUrl('/blog/');
  const isIndex = pathname.replace(/\/$/, '') === blogIndex.replace(/\/$/, '');
  return (
    <Layout {...layoutProps} noFooter>
      <DoriosMarketingShell activePage="blog">
        <div className="container margin-vert--lg">
          <div className="row">
            <BlogSidebar sidebar={sidebar} />
            <main className={clsx('col', hasSidebar ? 'col--7' : 'col--9 col--offset-1')}>
              {isIndex && <h1>{t('news')}</h1>}
              {children}
            </main>
            {toc && <div className="col col--2">{toc}</div>}
          </div>
        </div>
      </DoriosMarketingShell>
    </Layout>
  );
}
