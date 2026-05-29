import { useState } from 'react';
import { Banner } from '../components/ui/Banner';
import { BannerImage } from '../components/ui/BannerImage';
import { Bottom } from '../components/ui/Bottom';
import type { TabBarItemConfig } from '../components/ui/Bottom/TabBar';
import { Card } from '../components/ui/Card';
import { Category, CategoryItem } from '../components/ui/Category';
import { Image } from '../components/ui/Image';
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

const SAVINGS_BEAR_SRC = '/images/showcase/image-savings-bear.png';

export function HomeVariation() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bannerIndex] = useState<number>(0);

  return (
    <div className={styles.page}>
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />
        <TopNav title="춘식이" hasNotification />
      </div>

      <div className={styles.searchbarRow}>
        <Searchbar label="여름 휴가 이벤트를 알려드려요" />
      </div>

      <section className={styles.bannerSection} aria-label="프로모션 배너">
        <Banner
          caption="선착순 한정!"
          title="여름 적금 가입하고 금리 혜택 받기"
          currentIndex={bannerIndex}
          total={3}
          illustration={<BannerImage />}
        />
      </section>

      <nav className={styles.categorySection} aria-label="빠른 메뉴">
        <Category>
          <CategoryItem icon="id-card" label="운전면허증" />
          <CategoryItem label="내 적금" />
          <CategoryItem label="해외 환전" />
        </Category>
      </nav>

      <section className={styles.cardSection} aria-label="내 통장">
        <Card
          variant="lg"
          title="월급 통장"
          amount="2,350,000원"
          thumbnail={<Thumbnail variant="default" size={32} />}
          actions={[{ label: '카드신청' }, { label: '이체' }]}
          bottomRows={[
            { label: '세이프박스', value: '500,000원' },
            {
              label: '저금통',
              value: <Image src={SAVINGS_BEAR_SRC} alt="저금통 캐릭터" size={32} />,
            },
          ]}
        />
        <Card
          variant="sm"
          title="비상금 적금"
          amount="100,000원"
          showTitleStar={false}
          thumbnail={
            <Thumbnail
              variant="avatar"
              src="/images/showcase/thumbnail-avatar-ryan.png"
              alt="비상금 적금"
              size={32}
            />
          }
          style={{ background: 'var(--color-interactive-danger)' }}
        />
        <Card
          variant="sm"
          title="여행 모임통장"
          amount="40,000원"
          showTitleStar={false}
          thumbnail={
            <Thumbnail
              variant="photo"
              src="/images/showcase/thumbnail-photo-person.png"
              alt="여행 모임통장"
              size={32}
            />
          }
          style={{ background: 'var(--color-interactive-warning)' }}
        />
      </section>

      <div className={styles.bottomDock}>
        <Bottom items={TAB_ITEMS} activeId={activeTab} onChange={setActiveTab} fabState="default" />
      </div>
    </div>
  );
}
