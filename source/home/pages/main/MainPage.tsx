import { createElement } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './ui';
import Monogram from './Monogram';
import {Services,CodingTest,Contests} from './HomeSections';
import ProblemLibrary, { ContestBand } from './ProblemLibrary';
import './launch.css';
import './home.css';

export default function MainPage() {
  return (
    <>
      <Monogram />
      <div id="home-explore"><Services /></div>
      <CodingTest />
      <Contests />
      <ContestBand />
      <ProblemLibrary />
      <section className="wrap home-block home-notices" aria-labelledby="home-notices-title">
        <Reveal>
          <div className="past-heading">
            <h2 id="home-notices-title">공지사항</h2>
            <a className="more" href="/notices/">
              전체 보기 <ArrowRight size={17} />
            </a>
          </div>
          {createElement('zoj-public-notices', { 'list-only': '' })}
        </Reveal>
      </section>
    </>
  );
}
