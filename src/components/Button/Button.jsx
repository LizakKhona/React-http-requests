import s from "./Button.module.css"

export const LoadMoreBtn = ({ onLoadMoreBtn }) => (
    <button onClick={onLoadMoreBtn} className={s.button} type="button">
    Load More
  </button>
);