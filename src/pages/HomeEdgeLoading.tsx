import { useState } from 'react';
import { Bottom } from '../components/ui/Bottom';
import type { TabBarItemConfig } from '../components/ui/Bottom/TabBar';
import { Searchbar } from '../components/ui/Searchbar';
import { Skeleton } from '../components/ui/Skeleton';
import { StatusBar } from '../components/ui/StatusBar';
import { TopNav } from '../components/ui/TopNav';
import styles from './home/HomePage.module.css';

const TAB_ITEMS: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택' },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

export function HomeEdgeLoading() {
  const [activeTab, setActiveTab] = useState<string>('home');

  return (
    <div className={styles.page}>
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />
        <TopNav title="불러오는 중" />
      </div>

      <div className={styles.searchbarRow}>
        <Searchbar label="잠시만 기다려 주세요" />
      </div>

      <section className={styles.bannerSection} aria-label="프로모션 배너 로딩">
        <Skeleton variant="banner" />
      </section>

      <nav
        className={styles.categorySection}
        aria-label="빠른 메뉴 로딩"
        style={{ display: 'flex', gap: 'var(--spacing-7)', justifyContent: 'space-between' }}
      >
        <Skeleton variant="category-item" />
        <Skeleton variant="category-item" />
        <Skeleton variant="category-item" />
      </nav>

      <section
        className={styles.cardSection}
        aria-label="내 통장 로딩"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}
      >
        <Skeleton variant="card-lg" />
        <Skeleton variant="card-sm" />
        <Skeleton variant="card-sm" />
      </section>

      <div className={styles.bottomDock}>
        <Bottom items={TAB_ITEMS} activeId={activeTab} fabState="default" />
      </div>
    </div>
  );
}
