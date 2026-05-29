import { useState } from 'react';
import { Banner } from '../components/ui/Banner';
import { BannerImage } from '../components/ui/BannerImage';
import { Bottom } from '../components/ui/Bottom';
import type { TabBarItemConfig } from '../components/ui/Bottom/TabBar';
import { Card } from '../components/ui/Card';
import { Category, CategoryItem } from '../components/ui/Category';
import { Searchbar } from '../components/ui/Searchbar';
import { StatusBar } from '../components/ui/StatusBar';
import { Thumbnail } from '../components/ui/Thumbnail';
import { TopNav } from '../components/ui/TopNav';
import styles from './home/HomePage.module.css';

const TAB_ITEMS: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

export function HomeEdgeNegative() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bannerIndex] = useState<number>(0);

  return (
    <div className={styles.page}>
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />
        <TopNav title="라이언" hasNotification />
      </div>

      <div className={styles.searchbarRow}>
        <Searchbar label="잔액 부족 알림이 있어요" />
      </div>

      <section className={styles.bannerSection} aria-label="프로모션 배너">
        <Banner
          caption="잔액 부족"
          title="비상금 채우고 마이너스 막기"
          currentIndex={bannerIndex}
          total={3}
          illustration={<BannerImage />}
        />
      </section>

      <nav className={styles.categorySection} aria-label="빠른 메뉴">
        <Category>
          <CategoryItem icon="id-card" label="비상금 채우기" />
          <CategoryItem label="자동이체 점검" />
          <CategoryItem label="대출 한도" />
        </Category>
      </nav>

      <section className={styles.cardSection} aria-label="내 통장">
        <Card
          variant="lg"
          title="지출 통장"
          amount="-12,500원"
          thumbnail={<Thumbnail variant="default" size={32} />}
          actions={[{ label: '채우기' }, { label: '이체' }]}
          bottomRows={[
            { label: '세이프박스', value: '0원' },
            { label: '연체 위험', value: '예정 자동이체 3건' },
          ]}
          style={{ background: 'var(--color-interactive-danger)' }}
        />
        <Card
          variant="sm"
          title="비상금 통장"
          amount="0원"
          showTitleStar={false}
          thumbnail={<Thumbnail variant="default" size={32} />}
        />
        <Card
          variant="sm"
          title="모임 통장"
          amount="80,500원"
          showTitleStar={false}
          thumbnail={<Thumbnail variant="default" size={32} />}
        />
      </section>

      <div className={styles.bottomDock}>
        <Bottom items={TAB_ITEMS} activeId={activeTab} onChange={setActiveTab} fabState="default" />
      </div>
    </div>
  );
}
