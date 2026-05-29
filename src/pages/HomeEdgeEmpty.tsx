import { useState } from 'react';
import { Banner } from '../components/ui/Banner';
import { BannerImage } from '../components/ui/BannerImage';
import { Bottom } from '../components/ui/Bottom';
import type { TabBarItemConfig } from '../components/ui/Bottom/TabBar';
import { Card } from '../components/ui/Card';
import { Searchbar } from '../components/ui/Searchbar';
import { StatusBar } from '../components/ui/StatusBar';
import { Thumbnail } from '../components/ui/Thumbnail';
import { TopNav } from '../components/ui/TopNav';
import styles from './home/HomePage.module.css';

const TAB_ITEMS: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택' },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

export function HomeEdgeEmpty() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bannerIndex] = useState<number>(0);

  return (
    <div className={styles.page}>
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />
        <TopNav title="처음 오셨네요" />
      </div>

      <div className={styles.searchbarRow}>
        <Searchbar label="무엇을 도와드릴까요?" />
      </div>

      <section className={styles.bannerSection} aria-label="프로모션 배너">
        <Banner
          caption="신규 가입 혜택"
          title="첫 통장 만들고 5,000원 받기"
          currentIndex={bannerIndex}
          total={3}
          illustration={<BannerImage />}
        />
      </section>

      <section className={styles.cardSection} aria-label="내 통장">
        <Card
          variant="lg"
          title="아직 통장이 없어요"
          amount="월급 통장 만들러 가기"
          showTitleStar={false}
          thumbnail={<Thumbnail variant="default" size={32} />}
          actions={[{ label: '시작하기' }]}
          bottomRows={[
            { label: '예상 금리', value: '연 0.10%' },
            { label: '체크카드', value: '바로 발급' },
          ]}
        />
      </section>

      <div className={styles.bottomDock}>
        <Bottom items={TAB_ITEMS} activeId={activeTab} onChange={setActiveTab} fabState="default" />
      </div>
    </div>
  );
}
