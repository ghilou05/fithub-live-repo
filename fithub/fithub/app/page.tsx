import Navbar from "./landing-page-components/tsx/Navbar";
import HeroBanner from "./landing-page-components/tsx/HeroBanner";
import StatisticsBox from "./landing-page-components/tsx/StatisticsBox";
import TextCards from "./landing-page-components/tsx/TextCards";
import MobileBanner from "./landing-page-components/tsx/MobileBanner";
import CallToAction from "./landing-page-components/tsx/CallToAction";
import './landing-page-components/scss/navbar.scss';
import './landing-page-components/scss/hero-banner.scss';
import './landing-page-components/scss/stats-box.scss';
import './landing-page-components/scss/text-cards.scss';
import './landing-page-components/scss/mobile-banner.scss';
import './landing-page-components/scss/call-to-action.scss';

export default function Home() {
  return (
    <main className="main">
      <Navbar />
      <HeroBanner />
      <StatisticsBox />
      <TextCards /> 
      <MobileBanner />
      <CallToAction />
    </main>
  );
}
