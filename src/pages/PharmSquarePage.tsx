import { useState, type ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import '../styles/pharmsquare.css';

const title = '조제 실수를 줄이는 팜스퀘어 조제표 | 마이팜';
const description = '약별 총량 자동 계산, 횟수·일수 차이 표시, 처방 신호등과 환자별 포수 표시를 실제 조제 화면 예시로 확인하세요.';
const url = 'https://maipharm.com/pharmsquare';
const inquiry = '/customer/#name';
const images = '/img/pharmsquare/';

function Feature({ label, heading, children, visual, reverse, id }: {
  label: string; heading: ReactNode; children: ReactNode; visual: ReactNode; reverse?: boolean; id?: string;
}) {
  return <section className={'ps-feature' + (reverse ? ' ps-reverse' : '')} id={id}>
    <div className="ps-width">
      <div className="ps-copy">
        <strong>{label}</strong>
        <h2>{heading}</h2>
        {children}
      </div>
      <div className="ps-visual">{visual}</div>
    </div>
  </section>;
}

const drugs = [
  { name: '페니라민정', dose: 1, times: 2, days: 7 },
  { name: '슈다페드정', dose: 1, times: 3, days: 7 },
  { name: '뮤테란과립', dose: 1, times: 2, days: 3, separate: true },
  { name: '씨투스건조시럽', dose: 1, times: 2, days: 7, separate: true },
];

function DaysDemo() {
  const [delta, setDelta] = useState(-1);
  return <div className="ps-demo">
    <div className="ps-controls">
      <button aria-label="전체 일수 하루 줄이기" disabled={delta <= -2} onClick={() => setDelta(delta - 1)}>−</button>
      <span>일수</span>
      <button aria-label="전체 일수 하루 늘리기" disabled={delta >= 7} onClick={() => setDelta(delta + 1)}>+</button>
      <button onClick={() => setDelta(0)}>처음 처방으로</button>
    </div>
    <table aria-label="일수 조정에 따른 약별 총량 예시">
      <thead><tr><th>약품명</th><th>용량</th><th>횟수</th><th>일수</th><th>총량</th></tr></thead>
      <tbody>{drugs.map(drug => {
        const days = drug.days + delta;
        return <tr key={drug.name} className={drug.separate ? 'ps-separate' : ''}>
          <td>{drug.name}</td><td>{drug.dose}</td>
          <td className={drug.times !== 2 ? 'ps-different' : ''}>{drug.times}</td>
          <td className={drug.days !== 7 ? 'ps-different' : ''}>{days}</td>
          <td>{drug.dose * drug.times * days}</td>
        </tr>;
      })}</tbody>
    </table>
    <p aria-live="polite">체험용 예시 · {delta === 0 ? '처음 처방' : Math.abs(delta) + '일 ' + (delta > 0 ? '늘림' : '줄임')} · 슈다페드정 총 {3 * (7 + delta)}정</p>
  </div>;
}

function Usage() {
  const [filter, setFilter] = useState('');
  const rows = [['페니라민정','1,240','93건'],['슈다페드정','820','58건'],['뮤테란과립','460','39건'],['씨투스건조시럽','274','20건']]
    .filter(([name]) => name.includes(filter.trim()));
  return <div className="ps-demo ps-usage">
    <div><b>전체 약품 사용량</b><input aria-label="약품명으로 거르기" placeholder="약품명으로 거르기" value={filter} onChange={e => setFilter(e.target.value)} />
      <span aria-live="polite">총 {rows.length}개 약품</span></div>
    <table aria-label="약품별 총 사용량 예시">
      <thead><tr><th>약품명</th><th>총 사용량 ↓</th><th>처방 건수</th></tr></thead>
      <tbody>{rows.map(([name, count, rx]) => <tr key={name}><td>{name}</td><td>{count}</td><td>{rx}</td></tr>)}
        {!rows.length && <tr><td colSpan={3}>일치하는 약품이 없습니다.</td></tr>}
      </tbody>
    </table>
  </div>;
}

export default function PharmSquarePage() {
  return <div className="ps-page" lang="ko">
    <Helmet>
      <html lang="ko" /><title>{title}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={description} />
      <meta name="robots" content="noindex,follow" />
      <meta property="og:title" content={title} /><meta property="og:description" content={description} />
      <meta property="og:url" content={url} /><meta property="og:type" content="website" />
      <meta property="og:image" content="https://maipharm.com/img/og-maipharm.png" />
    </Helmet>
    <header className="ps-width ps-nav">
      <a href="/"><img src="/img/brand/logo-color.png" width="116" height="44" alt="마이팜 홈" /></a>
      <b>팜스퀘어</b><a className="ps-btn" href={inquiry}>도입 문의</a>
    </header>
    <main id="main-content">
      <section className="ps-hero">
        <div className="ps-width">
          <h1>조제 실수를 줄이는 <br />팜스퀘어 조제표</h1>
          <p>횟수와 일수가 다른 칸을 강조하고, 약별 총량을 자동 계산합니다. <br />따로 챙길 약은 표 아래 파란색으로 구분합니다.</p>
          <div className="ps-actions"><a className="ps-btn" href={inquiry}>도입 문의하기</a><a href="#features">업무별 기능 보기 ↓</a></div>
          <figure>
            <picture>
              <source media="(max-width: 720px)" srcSet={images + 'mobile.png'} width="390" height="496" />
              <img src={images + 'dispensing.png'} width="1210" height="520" alt="조제표에서 슈다페드정의 횟수와 뮤테란과립의 일수가 강조되고 뮤테란과립과 씨투스건조시럽은 파란색 행에 따로 표시됩니다." />
            </picture>
            <figcaption><b>총량 = 1회 용량 × 하루 횟수 × 일수</b>이름과 처방 수치, 신호등은 기능 설명용 가상 예시입니다.</figcaption>
          </figure>
        </div>
      </section>
      <Feature id="features" label="처방 신호등" heading={<>평소와 다른 용량을<br />이름 옆 신호등으로 확인하세요</>} reverse
        visual={<img loading="lazy" src={images+'signal.png'} width="462" height="305" alt="환자 이름 옆 노란 신호등을 눌렀을 때 열리는 슈다페드정 용량 비교 그래프" />}>
        <p>우리 약국의 처방 이력에서 약별 하루 용량 패턴을 학습합니다. 신호등을 누르면 초록색 막대는 기존 범위, 삼각형은 이번 처방의 하루 용량을 보여줍니다.</p>
        <ul className="ps-lights"><li>우선 확인</li><li>주의</li><li>경고 없음</li></ul>
        <small>초록은 확인한 기준에서 경고가 없다는 뜻입니다. 최종 판단은 약사가 합니다.</small>
      </Feature>
      <Feature label="전체 일수 조정" heading={<>하루를 줄이면<br />총량도 다시 계산합니다</>} visual={<DaysDemo />}>
        <p>하루를 줄이면 슈다페드정은 7일분에서 6일분으로, 총량은 21정에서 18정으로 바뀝니다. 예시 표의 −와 +를 눌러 모든 약의 일수를 함께 조정해 보세요.</p>
      </Feature>
      <Feature label="환자 구분과 포수" heading={<>환자별 색상과 포수를<br />목록에서 확인하세요</>} reverse
        visual={<img className="ps-list" loading="lazy" src={images+'patients.png'} width="212" height="272" alt="김민준 21포 파란색, 윤서연 14포 빨간색, 최지우 9포 빗금 표시" />}>
        <p>이름 오른쪽에 포수가 표시됩니다. 기본 색상은 남성이 파란색, 여성이 빨간색입니다. 환자별로 색을 바꿀 수 있고 가루약은 빗금으로 구분합니다.</p>
      </Feature>
      <Feature label="복약지도" heading={<>“지난번이랑 약이<br />달라졌나요?”</>}
        visual={<img loading="lazy" src={images+'comparison.png'} width="480" height="210" alt="빠진 약, 추가된 약과 하루 복용량의 증감을 구분한 처방 비교표" />}>
        <p>이전 처방과 오늘 처방을 비교하세요. 추가되거나 빠진 약, 하루 복용량이 달라진 약을 짚어가며 설명할 수 있습니다.</p>
      </Feature>
      <Feature label="QR 복약안내" heading={<>집에서도 다시 볼 수 있게<br />QR로 안내하세요</>} reverse
        visual={<div className="ps-phone" role="img" aria-label="휴대폰으로 보는 약국 안내 예시">
          <strong>● 봄빛약국</strong><b>흡입기 사용 안내</b>조제받은 분을 위한 사용 안내입니다
          <div>가　 <span>보통</span>　 크게　 아주 크게</div><em>약국에 전화하기</em>
        </div>}>
        <p>약국에서 만든 안내 자료를 QR 라벨로 건네세요. 환자는 휴대폰으로 사진과 영상을 다시 보고, 궁금한 점은 약국에 전화할 수 있습니다.</p>
      </Feature>
      <Feature label="약품 사용량" heading={<>다음 발주 전에<br />얼마나 썼는지 살펴보세요</>} visual={<Usage />}>
        <p>기간을 정하면 약품별 총사용량과 처방 건수를 볼 수 있습니다. 자주 쓰는 약부터 살펴보고 발주할 수량을 정할 때 참고하세요.</p>
      </Feature>
      <section className="ps-end"><div className="ps-width">
        <h2>우리 약국에서도 <br />쓸 수 있을까요?</h2>
        <p>지금 쓰는 청구 프로그램을 알려주시면<br />연동 가능 여부와 도입 절차를 안내해 드립니다.</p>
        <a className="ps-btn" href={inquiry}>팜스퀘어 도입 문의하기</a>
      </div></section>
    </main>
    <footer className="ps-width">© MaiPharm<a href="/">마이팜 홈페이지 ↗</a></footer>
  </div>;
}
