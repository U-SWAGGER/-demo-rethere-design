// 작품 카드. 그림이 없으면 방영 연도를 윤곽선으로 보여 준다
export default function WorkCard({ w }) {
  return (
    <article className="wcard">
      <div className="wcard-im" style={{ backgroundImage: w.photo, backgroundPosition: w.pos }}>
        {w.noimg && <span aria-hidden="true">{w.y}</span>}
      </div>
      <h3>
        <a href="#rt" onClick={w.open}>
          {w.t}
        </a>
      </h3>
      <p>
        {w.k} · {w.y} <i>/</i> {w.cnt}
      </p>
    </article>
  );
}
