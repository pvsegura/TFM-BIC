import { Button } from "@verbysia/ui";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Outlet, useLocation, useMatches } from "react-router";
import { Link, NavLink } from "../components/app-link.js";

import { CourseBadge } from "../components/course-badge.js";
import { courseHome } from "../course/courses.js";
import { useCourse } from "../course/use-course.js";
import { useCourseAccountSync } from "../course/use-course-account-sync.js";
import { useCurrentUser } from "../hooks/use-current-user.js";
import { useLogout } from "../hooks/use-logout.js";
import { m } from "../i18n/index.js";
import { useThemeStore } from "../state/theme-store.js";

const t = m.layout;

const NAV_LIST_ID = "primary-nav-links";

const supportsViewTransitions =
  typeof document !== "undefined" && "startViewTransition" in document;

/** A menu link; the page being read (and the pages under it) is underlined in the accent colour. */
function MenuLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm decoration-accent decoration-2 underline-offset-[6px] hover:underline ${isActive ? "font-bold underline" : ""}`
      }
    >
      {children}
    </NavLink>
  );
}

/** A route opts out of the centred column (the public homepage, M20A) with `handle: { fullBleed: true }`. */
/** The course chooser (/) belongs to no course: `handle: { courseless: true }` hides the course menus. */
function isCourselessHandle(handle: unknown): boolean {
  return typeof handle === "object" && handle !== null && "courseless" in handle
    ? handle.courseless === true
    : false;
}

function isFullBleedHandle(handle: unknown): boolean {
  return typeof handle === "object" && handle !== null && "fullBleed" in handle
    ? handle.fullBleed === true
    : false;
}

export function RootLayout() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const { data: currentUser } = useCurrentUser();
  useCourseAccountSync(Boolean(currentUser));
  const logoutMutation = useLogout();
  const { pathname, hash } = useLocation();

  // In-page links (e.g. /privacy#privacy-rights): once the page has rendered, scroll to the target.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 150);
    return () => {
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);
  const matches = useMatches();
  const fullBleed = matches.some((match) => isFullBleedHandle(match.handle));
  const courseless = matches.some((match) => isCourselessHandle(match.handle));
  const course = useCourse();
  const frameWidth = fullBleed ? "max-w-7xl" : "max-w-5xl";
  // M21: the signed-in navigation needs the wider frame to stay on one row; content keeps its column.
  const headerWidth = "max-w-7xl";

  // The small-screen menu is open *for the page it was opened on*, so following any link (a new
  // pathname) closes it without an effect.
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null);
  const menuOpen = menuOpenedOn === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function closeMenuOnEscape(event: KeyboardEvent) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpenedOn(null);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <div className="app-paper flex min-h-screen flex-col text-primary dark:text-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-primary"
      >
        {t.skipToContent}
      </a>

      <header
        className="relative z-20 border-b border-primary/10 dark:border-surface/10"
        onKeyDown={closeMenuOnEscape}
      >
        <div
          className={`mx-auto flex ${headerWidth} flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4`}
        >
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <Link
              to={courseless ? "/" : courseHome(course)}
              className="font-display text-lg font-bold tracking-tight underline decoration-accent decoration-2 underline-offset-[6px]"
            >
              {t.brand}
            </Link>
            {courseless ? null : <CourseBadge />}
          </div>

          <nav
            aria-label={t.primaryNavLabel}
            className="flex grow flex-wrap items-center justify-end gap-x-4 gap-y-2 xl:grow-0"
          >
            <button
              ref={menuButtonRef}
              type="button"
              className="rounded-md border border-primary px-3 py-2 text-sm font-medium xl:hidden dark:border-surface"
              aria-expanded={menuOpen}
              aria-controls={NAV_LIST_ID}
              onClick={() => setMenuOpenedOn(menuOpen ? null : pathname)}
            >
              {t.menu}
            </button>

            <ul
              id={NAV_LIST_ID}
              className={`${
                menuOpen ? "order-last flex basis-full flex-col items-start py-2" : "hidden"
              } gap-x-4 gap-y-3 xl:order-none xl:flex xl:basis-auto xl:flex-row xl:flex-nowrap xl:items-center xl:py-0`}
            >
              {currentUser ? (
                <>
                  {(courseless ? [] : t.signedInLinks).map((link) => (
                    <li key={link.to}>
                      <MenuLink to={link.to}>{link.label}</MenuLink>
                    </li>
                  ))}
                  {currentUser.role === "TEACHER" ? (
                    <li>
                      <MenuLink to="/teacher">{t.teaching}</MenuLink>
                    </li>
                  ) : null}
                  {currentUser.role === "ADMIN" ? (
                    <li>
                      <MenuLink to="/admin">{t.admin}</MenuLink>
                    </li>
                  ) : null}
                  {/* Account items sit apart from the learning links on wide screens. */}
                  <li className="xl:border-l xl:border-primary/20 xl:pl-4 dark:xl:border-surface/20">
                    <MenuLink to="/profile">{t.profile}</MenuLink>
                  </li>
                  <li
                    className="max-w-[16rem] truncate text-sm text-primary/70 xl:max-w-[11rem] dark:text-surface/70"
                    title={currentUser.email}
                  >
                    {currentUser.email}
                  </li>
                  <li>
                    <Button
                      variant="secondary"
                      onClick={() => logoutMutation.mutate()}
                      disabled={logoutMutation.isPending}
                    >
                      {t.logout}
                    </Button>
                  </li>
                </>
              ) : (
                <>
                  {(courseless ? [] : t.publicLinks).map((link) => (
                    <li key={link.to}>
                      <MenuLink to={link.to}>{link.label}</MenuLink>
                    </li>
                  ))}
                  <li>
                    <MenuLink to="/login">{t.login}</MenuLink>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="inline-flex rounded-full bg-accent px-4 py-2 text-sm font-bold whitespace-nowrap text-primary hover:brightness-95"
                    >
                      {t.register}
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <Button
              variant="secondary"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={t.themeToggleLabel}
            >
              {theme === "dark" ? t.themeDark : t.themeLight}
            </Button>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        // flex-1 keeps the footer at the bottom of the window on short pages.
        className={`w-full flex-1 ${fullBleed ? "" : "app-column mx-auto max-w-5xl px-4"}`}
        data-layout={fullBleed ? "full-bleed" : undefined}
      >
        {/* Without the View Transitions API, each new page still fades in (keyed by path). */}
        <div key={pathname} className={supportsViewTransitions ? undefined : "page-enter"}>
          <Outlet />
        </div>
      </main>

      <footer
        className={`border-t border-primary/10 bg-paper-shade/40 dark:border-surface/10 dark:bg-night-paper/40 ${fullBleed ? "" : "mt-12"}`}
      >
        <div className={`mx-auto ${frameWidth} px-4 py-8 font-display text-[0.95rem]`}>
          <nav aria-label={t.footerNavLabel} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.footerGroups
              .filter((group) => !(courseless && "course" in group && group.course))
              .map((group) => (
                <div key={group.title}>
                  <h2 className="text-base font-bold tracking-tight text-accent-ink dark:text-accent">
                    {group.title}
                  </h2>
                  <ul className="mt-2 space-y-1.5 font-medium">
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} className="hover:underline">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </nav>
          <p className="mt-6">
            <Link
              to="/odstapienie"
              className="inline-block rounded-md border border-primary px-3 py-1.5 font-medium hover:underline dark:border-surface"
            >
              {t.withdrawalLink}
            </Link>
          </p>
          <p className="mt-6 border-t border-primary/10 pt-4 text-sm text-primary/70 dark:border-surface/10 dark:text-surface/70">
            {t.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
