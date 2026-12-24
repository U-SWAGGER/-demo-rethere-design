// 모두 현장 사진이 들어갈 자리의 그림이다
import sea from '../assets/sea.jpg';
import crossing from '../assets/crossing.jpg';
import tunnel from '../assets/tunnel.jpg';
import gapado from '../assets/gapado.jpg';
import village from '../assets/village.jpg';
import jetty from '../assets/jetty.jpg';
import saejae from '../assets/saejae.jpg';
import dabang from '../assets/dabang.jpg';
import observatory from '../assets/observatory.jpg';
import seondol from '../assets/seondol.jpg';
import cheongnyeongpo from '../assets/cheongnyeongpo.jpg';
import gone from '../assets/gone.jpg';

const url = (src) => `url(${src})`;

export const IM = {
  sea: url(sea),
  cross: url(crossing),
  tunnel: url(tunnel),
  gapa: url(gapado),
  vill: url(village),
  jetty: url(jetty),
  saejae: url(saejae),
  dabang: url(dabang),
  byeol: url(observatory),
  seondol: url(seondol),
  cheong: url(cheongnyeongpo),
  gone: url(gone),
};
