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
// 장소 상세 시안 이미지에서 잘라 낸 예시 사진. 원본 사진이 생기면 바꾼다
import dabangFront from '../assets/dabang-front.webp';
import dabangStreet from '../assets/dabang-street.webp';
import dabangRoom from '../assets/dabang-room.webp';
import dabangMap from '../assets/dabang-map.webp';
import cheongPhoto from '../assets/cheong-photo.webp';
import byeolPhoto from '../assets/byeol-photo.webp';
import seondolPhoto from '../assets/seondol-photo.webp';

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
  dabangFront: url(dabangFront),
  dabangStreet: url(dabangStreet),
  dabangRoom: url(dabangRoom),
  dabangMap: url(dabangMap),
  cheongPhoto: url(cheongPhoto),
  byeolPhoto: url(byeolPhoto),
  seondolPhoto: url(seondolPhoto),
};
