"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Plus, X } from "lucide-react";
import { cookieCopy } from "@/data/contact";
import {
  closeConsentSettings,
  openConsentSettings,
  saveConsent,
  useConsent,
  useConsentSettingsOpen,
} from "@/lib/consent";
import styles from "./cookie-notice.module.css";

const REOPEN_ID = "cookie-settings-link";

/** A small link under the form that reopens the settings once a choice has been made. */
export function CookieSettingsLink() {
  const consent = useConsent();
  // before a choice the notice itself is on screen; the link keeps its place (hidden) so nothing moves when it appears
  const ready = consent !== "unknown" && consent !== null;
  return (
    <button
      id={REOPEN_ID}
      type="button"
      onClick={openConsentSettings}
      className={styles.reopen}
      data-ready={ready}
      inert={!ready}
    >
      Cookie settings
    </button>
  );
}

const FOCUSABLE =
  'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/**
 * The cookie notice. Place it as the last child of a `position: relative` card: it floats over the
 * bottom of the card (and follows the visitor while the card is on screen) until a choice is made, and
 * "Cookie settings" opens a dialog over the card with the rest dimmed behind it.
 * The choice is kept in this browser (see lib/consent.ts). Nothing is shown without JavaScript, since
 * without JavaScript this site sets and reads nothing.
 */
export function CookieNotice() {
  const uid = useId();
  const consent = useConsent();
  const reopened = useConsentSettingsOpen();
  const [shown, setShown] = useState<"notice" | "settings">("notice");
  // the switches start from the saved choice (or off) until the visitor touches one
  const [edited, setEdited] = useState<{
    analytics: boolean;
    marketing: boolean;
  } | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const decided = consent !== "unknown" && consent !== null;
  const view = decided && reopened ? "settings" : shown;
  const dialogOpen = view === "settings" && (consent === null || decided);
  const bannerOpen = consent === null && view === "notice";
  const draft = edited ?? {
    analytics: decided ? consent.analytics : false,
    marketing: decided ? consent.marketing : false,
  };

  // the dialog takes focus when it opens, and keeps it inside while it is open
  useEffect(() => {
    if (!dialogOpen || !sheet.current) return;
    sheet.current
      .querySelector<HTMLElement>("[data-autofocus]")
      ?.focus({ preventScroll: true });
    // bring the whole window into view, clear of the sticky header
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sheet.current.scrollIntoView({
      block: "nearest",
      behavior: calm ? "auto" : "smooth",
    });
  }, [dialogOpen]);

  const finish = (analytics: boolean, marketing: boolean, said: string) => {
    saveConsent({ analytics, marketing });
    setMessage(said);
    setShown("notice");
    setEdited(null);
    setExpanded(null);
    // the buttons are about to disappear, so keep keyboard users in place
    requestAnimationFrame(() => document.getElementById(REOPEN_ID)?.focus());
  };

  const openSettings = (event: React.MouseEvent<HTMLElement>) => {
    opener.current = event.currentTarget;
    setEdited(null);
    setShown("settings");
  };

  const closeSettings = () => {
    setEdited(null);
    setExpanded(null);
    if (decided) closeConsentSettings();
    else setShown("notice");
    requestAnimationFrame(() => {
      const back = opener.current?.isConnected
        ? opener.current
        : document.getElementById(REOPEN_ID);
      back?.focus();
    });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeSettings();
      return;
    }
    if (event.key !== "Tab" || !sheet.current) return;
    const items = [
      ...sheet.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    ].filter((item) => item.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const rows = [
    { field: "necessary", ...cookieCopy.categories[0] },
    { field: "analytics", ...cookieCopy.categories[1] },
    { field: "marketing", ...cookieCopy.categories[2] },
  ] as const;

  return (
    <>
      <div className={styles.dock} data-open={bannerOpen}>
        <section
          className={styles.panel}
          aria-label="Cookie preferences"
          inert={!bannerOpen}
        >
          <div className={styles.top}>
            <p className={styles.text}>
              {cookieCopy.text}{" "}
              {/* there is no separate privacy page, so this opens the plain-language settings instead */}
              <button
                type="button"
                onClick={openSettings}
                className={styles.inline}
              >
                {cookieCopy.noticeLink}
              </button>
              .
            </p>
            <button
              type="button"
              onClick={() => finish(false, false, "Optional cookies declined.")}
              className={styles.close}
              aria-label="Close and decline optional cookies"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => finish(false, false, "Optional cookies declined.")}
              className={styles.btn}
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() =>
                finish(
                  true,
                  true,
                  "Cookie preferences saved: all cookies allowed.",
                )
              }
              className={styles.btn}
              data-primary="true"
            >
              I understand
            </button>
            <button
              type="button"
              onClick={openSettings}
              className={styles.more}
            >
              Cookie settings
              <ArrowRight aria-hidden />
            </button>
          </div>
        </section>
      </div>

      <div
        className={styles.scrim}
        data-open={dialogOpen}
        onKeyDown={onKeyDown}
        onClick={(event) =>
          event.target === event.currentTarget && closeSettings()
        }
      >
        <div
          ref={sheet}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${uid}-title`}
          className={styles.sheet}
          inert={!dialogOpen}
        >
          <div className={styles.sheetHead}>
            <h2 id={`${uid}-title`} className={styles.title}>
              {cookieCopy.settingsTitle}
            </h2>
            <button
              type="button"
              onClick={closeSettings}
              className={styles.close}
              aria-label="Close cookie settings"
              data-autofocus=""
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
          <div className={styles.sheetBody}>
            <p className={styles.text}>{cookieCopy.settingsIntro}</p>
            <h3 className={styles.sub}>Manage consent preferences</h3>
            <ul className={styles.list}>
              {rows.map((row) => {
                const open = expanded === row.field;
                const always = row.field === "necessary";
                return (
                  <li
                    key={row.field}
                    className={styles.row}
                    data-open={open || undefined}
                  >
                    <div className={styles.rowHead}>
                      <button
                        type="button"
                        className={styles.rowToggle}
                        aria-expanded={open}
                        aria-controls={`${uid}-${row.field}`}
                        onClick={() => setExpanded(open ? null : row.field)}
                      >
                        <Plus aria-hidden className={styles.plus} />
                        {row.name} cookies
                      </button>
                      {always ? (
                        <span className={styles.always}>Always active</span>
                      ) : (
                        <input
                          type="checkbox"
                          role="switch"
                          className={styles.switch}
                          aria-label={`${row.name} cookies`}
                          checked={draft[row.field]}
                          onChange={(event) =>
                            setEdited({
                              ...draft,
                              [row.field]: event.target.checked,
                            })
                          }
                        />
                      )}
                    </div>
                    <div
                      id={`${uid}-${row.field}`}
                      className={styles.more2}
                      data-open={open || undefined}
                    >
                      <p className={styles.hint}>{row.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={styles.sheetFoot}>
            <button
              type="button"
              onClick={() => finish(false, false, "Optional cookies rejected.")}
              className={styles.btn}
            >
              Reject all
            </button>
            <button
              type="button"
              onClick={() =>
                finish(
                  draft.analytics,
                  draft.marketing,
                  "Cookie preferences saved.",
                )
              }
              className={styles.btn}
              data-primary="true"
            >
              Confirm my choices
            </button>
          </div>
        </div>
      </div>

      <p role="status" className="sr-only">
        {message}
      </p>
    </>
  );
}
