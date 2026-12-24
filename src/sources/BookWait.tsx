import { useText } from "../app/model";

export function BookWait({ page }: { page: number }) {
  const t = useText();
  return (
    <div className="bookWait" role="status">
      <span className="flipBook" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      {t("Загрузка|Завантаження")} · {page}
    </div>
  );
}
