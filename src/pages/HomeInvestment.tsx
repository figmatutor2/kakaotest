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

export function HomeInvestment() {
  const [activeTab, setActiveTab] = useState<string>('invest');
  const [bannerIndex] = useState<number>(0);

  return (
    <div className={styles.page}>
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />
        <TopNav title="어피치" hasNotification />
      </div>

      <div className={styles.searchbarRow}>
        <Searchbar label="포트폴리오 리포트를 알려드려요" />
      </div>

      <section className={styles.bannerSection} aria-label="프로모션 배너">
        <Banner
          caption="투자 리포트"
          title="이번 달 수익 +3.2%"
          currentIndex={bannerIndex}
          total={3}
          illustration={<BannerImage />}
        />
      </section>

      <nav className={styles.categorySection} aria-label="빠른 메뉴">
        <Category>
          <CategoryItem icon="id-card" label="주식" />
          <CategoryItem icon="id-card" label="미국주식" />
          <CategoryItem icon="id-card" label="ETF" />
        </Category>
      </nav>

      <section className={styles.cardSection} aria-label="내 투자">
        <Card
          variant="lg"
          title="투자 통장"
          amount="5,820,000원"
          thumbnail={<Thumbnail variant="default" size={32} />}
          actions={[{ label: '매수' }, { label: '매도' }]}
          bottomRows={[
            { label: '오늘 수익', value: '+12,500원' },
            { label: '누적 수익률', value: '+3.2%' },
          ]}
          style={{ background: 'var(--color-interactive-action)' }}
        />
        <Card
          variant="sm"
          title="미국주식"
          amount="1,240,000원"
          showTitleStar={false}
          thumbnail={<Thumbnail variant="default" size={32} />}
          style={{ background: 'var(--color-interactive-positive)' }}
        />
        <Card
          variant="sm"
          title="청약통장"
          amount="2,400,000원"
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
