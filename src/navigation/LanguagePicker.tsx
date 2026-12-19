import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Languages, LoaderCircle } from "lucide-react";
import { LiquidKey } from "../app/LiquidKey";
import { useApp, useText } from "../app/model";
import { languages, loadLanguage, type Language } from "../i18n/language";
import ru from "flag-icons/flags/1x1/ru.svg";
import uk from "flag-icons/flags/1x1/ua.svg";
import en from "flag-icons/flags/1x1/gb.svg";
import de from "flag-icons/flags/1x1/de.svg";
import fr from "flag-icons/flags/1x1/fr.svg";
import es from "flag-icons/flags/1x1/es.svg";
import zh from "flag-icons/flags/1x1/cn.svg";
import it from "flag-icons/flags/1x1/it.svg";

const flags = { ru, uk, en, de, fr, es, zh, it };
const choices = Object.keys(languages) as Language[];

function Flag({ code }: { code: Language }) {
  return <img className="localeFlag" src={flags[code]} alt="" width={24} height={24} />;
}

export function LanguagePicker({ mobile = false }: { mobile?: boolean }) {
  const t = useText();
  const lang = useApp((s) => s.lang);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<Language>();
  const [failed, setFailed] = useState(false);
  const label = t("Язык|Мова");
  const [name, code] = languages[lang];

  useEffect(() => {
    const popup = menu.current;
    const button = trigger.current;
    if (!open || !popup || !button) return;
    function place() {
      const rect = button!.getBoundingClientRect();
      const el = popup!;
      const above = rect.top - 16;
      const below = innerHeight - rect.bottom - 16;
      const up = below < el.scrollHeight && above > below;
      el.style.maxHeight = Math.max(90, up ? above : below) + "px";
      el.style.left = Math.max(8, Math.min(rect.right, innerWidth - 8) - el.offsetWidth) + "px";
      el.style.top = (up ? rect.top - el.offsetHeight - 8 : rect.bottom + 8) + "px";
      el.dataset.side = up ? "above" : "below";
    }
    place();
    const current = popup.querySelector<HTMLElement>('[aria-checked="true"]')!;
    current.focus({preventScroll:true});
    popup.scrollTop = Math.max(0, current.offsetTop - popup.clientHeight / 2);
    window.addEventListener("resize",place);
    const dialog = button.closest("dialog");
    dialog?.addEventListener("scroll",place,true);
    return () => {
      window.removeEventListener("resize",place);
      dialog?.removeEventListener("scroll",place,true);
    };
  }, [open]);

  function close() {
    menu.current?.hidePopover();
    trigger.current?.focus({preventScroll:true});
  }

  async function select(next: Language) {
    if (pending) return;
    if (next === lang) return close();
    setPending(next);
    setFailed(false);
    try {
      const locale = await loadLanguage(next);
      useApp.setState(locale);
      if (menu.current?.matches(":popover-open")) close();
    } catch {
      setFailed(true);
    } finally {
      setPending(undefined);
    }
  }

  function keyboard(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Tab") {
      menu.current?.hidePopover();
      return;
    }
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      return close();
    }
    const items = Array.from(e.currentTarget.querySelectorAll("button"));
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp") next = (i + items.length - 1) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key.length === 1 && e.key.trim()) next = choices.findIndex(k => languages[k][0].toLowerCase().startsWith(e.key.toLowerCase()));
    if (next >= 0) {
      e.preventDefault();
      items[next].focus();
    }
  }

  return (
    <div className="localePicker">
      <LiquidKey ref={trigger} className="localeToggle" aria-label={label + " · " + name}
        aria-expanded={open} aria-haspopup="menu" aria-controls={id} popoverTarget={id}
        onKeyDown={e => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            menu.current?.showPopover();
          }
        }}>
        <Flag code={lang} />
        <span lang={lang}>{mobile ? name : code}</span>
        <ChevronDown aria-hidden size={15}/>
      </LiquidKey>
      <div id={id} ref={menu} popover="auto" role="menu" aria-label={label} className="localeMenu"
        onToggle={e => setOpen(e.newState === "open")} onKeyDown={keyboard}>
        <div className="localeHead" aria-hidden><Languages size={17}/>{label}<i/></div>
        {choices.map(k=>
          <button key={k} role="menuitemradio" lang={k} type="button" aria-checked={lang === k}
            tabIndex={-1} className="localeRow" onClick={() => select(k)}>
            <Flag code={k}/>
            <span>{languages[k][0]}</span>
            {pending === k ? <LoaderCircle className="waiting" aria-hidden size={16}/> :
              lang === k ? <Check aria-hidden size={18}/> : <small aria-hidden>{languages[k][1]}</small>}
          </button>)}
        {failed && <p role="alert">{languages[lang][3]}</p>}
      </div>
    </div>
  );
}
