// components/dashboard/Navbar.tsx

"use client";

import Link from "next/link";
import styles from "./navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.dashboardNavbar}>
      {/* LEFT SIDE */}
      <div className={styles.navbarLeft}>
        <div className={styles.logoBox}>
          <div className={styles.logoCircle}>
            S
          </div>

          <div>
            <h2 className={styles.logoTitle}>
              Sameer Dashboard
            </h2>

            <p className={styles.logoSubtitle}>
              Creative Developer Panel
            </p>
          </div>
        </div>
      </div>

      {/* CENTER MENU */}
      <nav className={styles.navbarCenter}>
        <Link
          href="/dashboard"
          className={`${styles.navItem} ${styles.active}`}
        >
          <span>🏠</span>
          Dashboard
        </Link>

        <Link
          href="/dashboard/projects"
          className={styles.navItem}
        >
          <span>🚀</span>
          Projects

          <span className={styles.menuCount}>
            12
          </span>
        </Link>

        <Link
          href="/dashboard/messages"
          className={styles.navItem}
        >
          <span>💬</span>
          Messages

          <span className={styles.menuCount}>
            24
          </span>
        </Link>

        <Link
          href="/dashboard/settings"
          className={styles.navItem}
        >
          <span>⚙️</span>
          Settings
        </Link>
      </nav>

      {/* RIGHT SIDE */}
      <div className={styles.navbarRight}>
        {/* PROFILE */}
        <div className={styles.profileBox}>
          <img
            className={styles.profileImage}
            src="https://i.pravatar.cc/150?img=12"
            alt="profile"
          />

          <div className={styles.profileInfo}>
            <h4 className={styles.profileName}>
              Sameer
            </h4>

            <p className={styles.profileRole}>
              Full Stack Developer
            </p>
          </div>
        </div>

        {/* LOGOUT BUTTON */}
        <button className={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </header>
  );
}