"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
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

/** A small link under the form that reopens the notice once a choice has been made. */
export function CookieSettingsLink() {
  const consent = useConsent();
  // nothing to reopen until a choice exists (the notice itself is on screen before that)
  if (consent === "unknown" || consent === null) return null;
  return (
    <button id={REOPEN_ID} type="button" onClick={openConsentSettings} className={styles.reopen}>
      Cookie settings
    </button>
  );
}

/**
 * The cookie notice above the form. It shows until the visitor chooses, and the choice is kept
 * in this browser (see lib/consent.ts). It renders nothing visible on the server or without
 * JavaScript, since without JavaScript this site sets and reads nothing.
 */
export function CookieNotice() {
  const consent = useConsent();
  const reopened = useConsentSettingsOpen();
  const [shown, setShown] = useState<"notice" | "settings">("notice");
  // the toggles start from the saved choice (or off) until the visitor touches one
  const [edited, setEdited] = useState<{ analytics: boolean; marketing: boolean } | null>(null);
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLParagraphElement>(null);
  const first = useRef<HTMLButtonElement>(null);

  const decided = consent !== "unknown" && consent !== null;
  const open = consent === null || (decided && reopened);
  // reopened from the link under the form: go straight to the settings
  const view = decided && reopened ? "settings" : shown;
  const draft = edited ?? { analytics: decided ? consent.analytics : false, marketing: decided ? consent.marketing : false };

  // moving to the settings view hands focus to its heading
  useEffect(() => {
    if (open && view === "settings") heading.current?.focus();
  }, [open, view]);

  const finish = (analytics: boolean, marketing: boolean, said: string) => {
    saveConsent({ analytics, marketing });
    setMessage(said);
    setShown("notice");
    setEdited(null);
    // the buttons are about to disappear, so keep keyboard users in place
    requestAnimationFrame(() => document.getElementById(REOPEN_ID)?.focus());
  };

  const showSettings = () => {
    setEdited(null);
    setShown("settings");
  };

  const back = () => {
    setEdited(null);
    if (decided) {
      closeConsentSettings();
      requestAnimationFrame(() => document.getElementById(REOPEN_ID)?.focus());
    } else {
      setShown("notice");
      requestAnimationFrame(() => first.current?.focus());
    }
  };

  const toggles = [
    { field: "analytics", name: cookieCopy.categories[1].name, text: cookieCopy.categories[1].text },
    { field: "marketing", name: cookieCopy.categories[2].name, text: cookieCopy.categories[2].text },
  ] as const;

  return (
    <>
      <div className={styles.wrap} data-open={open}>
        <div className={styles.clip}>
          <section className={styles.panel} aria-label="Cookie preferences" inert={!open}>
            {view === "notice" ? (
              <>
                <div className={styles.top}>
                  <p className={styles.text}>
                    {cookieCopy.text}{" "}
                    {/* there is no separate privacy page, so this opens the plain-language settings instead */}
                    <button type="button" onClick={showSettings} className={styles.inline}>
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
                  <button ref={first} type="button" onClick={() => finish(false, false, "Optional cookies declined.")} className={styles.btn}>
                    Decline
                  </button>
                  <button type="button" onClick={() => finish(true, true, "Cookie preferences saved: all cookies allowed.")} className={styles.btn} data-primary="true">
                    Accept
                  </button>
                  <button type="button" onClick={showSettings} className={styles.more}>
                    Cookie settings
                    <ArrowRight aria-hidden />
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* not a heading: the notice sits before the form's own h2, so a heading here would skip a level */}
                <p ref={heading} tabIndex={-1} className={styles.title}>
                  {cookieCopy.settingsTitle}
                </p>
                <p className={`${styles.text} ${styles.intro}`}>{cookieCopy.settingsIntro}</p>
                <ul className={styles.list}>
                  <li className={styles.row}>
                    <label htmlFor="cookie-necessary">
                      <span className={styles.name}>{cookieCopy.categories[0].name}</span>
                      <span className={styles.hint}>{cookieCopy.categories[0].text}</span>
                    </label>
                    <input id="cookie-necessary" type="checkbox" role="switch" className={styles.switch} checked disabled readOnly />
                  </li>
                  {toggles.map((item) => (
                    <li key={item.field} className={styles.row}>
                      <label htmlFor={`cookie-${item.field}`}>
                        <span className={styles.name}>{item.name}</span>
                        <span className={styles.hint}>{item.text}</span>
                      </label>
                      <input
                        id={`cookie-${item.field}`}
                        type="checkbox"
                        role="switch"
                        className={styles.switch}
                        checked={draft[item.field]}
                        onChange={(event) => setEdited({ ...draft, [item.field]: event.target.checked })}
                      />
                    </li>
                  ))}
                </ul>
                <div className={styles.actions}>
                  <button type="button" onClick={() => finish(draft.analytics, draft.marketing, "Cookie preferences saved.")} className={styles.btn} data-primary="true">
                    Save choices
                  </button>
                  <button type="button" onClick={back} className={styles.btn}>
                    Back
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
      <p role="status" className="sr-only">
        {message}
      </p>
    </>
  );
}
