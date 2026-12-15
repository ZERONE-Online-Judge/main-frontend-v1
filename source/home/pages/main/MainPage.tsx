import { createElement } from 'react';
import Monogram from './Monogram';
import {Services,CodingTest,Contests} from './HomeSections';
import './launch.css';
import './home.css';

export default function MainPage() {
  return (
    <>
      <Monogram />
      <div id="home-explore"><Services /></div>
      <CodingTest />
      <Contests />
      {createElement('zoj-public-notices')}
    </>
  );
}
