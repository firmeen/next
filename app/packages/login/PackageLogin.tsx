"use client";

import {
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  Link2,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPinned,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import styles from "./package-login.module.css";

interface PackageLoginProps {
  backgroundUrl: string;
}

const VALUE_ITEMS = [
  {
    icon: Building2,
    title: "Company Intelligence",
    description:
      "วิเคราะห์ข้อมูลบริษัท ลูกค้า และกลุ่มเป้าหมายในมุมมองเดียว",
  },
  {
    icon: Link2,
    title: "Linkage Network",
    description:
      "สำรวจความเชื่อมโยงระหว่างบริษัทและกรรมการแบบ Interactive",
  },
  {
    icon: MapPinned,
    title: "Location Insight",
    description:
      "เชื่อมโยงข้อมูลธุรกิจกับพื้นที่และความเสี่ยงผ่านแผนที่",
  },
];

export default function PackageLogin({
  backgroundUrl,
}: PackageLoginProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] =
    useState(true);
  const [showPassword, setShowPassword] =
    useState(false);
  const [isSubmitting, setIsSubmitting] =
    useState(false);
  const [error, setError] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("กรุณากรอกอีเมล");
      return;
    }

    if (!password.trim()) {
      setError("กรุณากรอกรหัสผ่าน");
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      router.push("/packages/request");
    }, 700);
  }

  return (
    <main
      className={styles.page}
      style={{
        backgroundImage: `
          linear-gradient(
            115deg,
            rgba(4, 12, 50, 0.94) 0%,
            rgba(11, 28, 92, 0.82) 42%,
            rgba(10, 25, 82, 0.48) 100%
          ),
          url("${backgroundUrl}")
        `,
      }}
    >
      <div className={styles.gridPattern} />

      <motion.div
        className={`${styles.aurora} ${styles.auroraOne}`}
        animate={{
          x: [0, 80, 0],
          y: [0, 40, 0],
          scale: [1, 1.18, 1],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className={`${styles.aurora} ${styles.auroraTwo}`}
        animate={{
          x: [0, -60, 0],
          y: [0, -50, 0],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <header className={styles.topbar}>
        <Link
          href="/packages/login"
          className={styles.brand}
        >
          <span className={styles.brandMark}>
            <ShieldCheck />
          </span>

          <span>
            <strong>Dhipaya Intelligence</strong>
            <small>Enterprise Data Platform</small>
          </span>
        </Link>

        <div className={styles.systemStatus}>
          <span className={styles.statusDot} />
          System Operational
        </div>
      </header>

      <section className={styles.content}>
        <motion.div
          className={styles.hero}
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.75,
            ease: "easeOut",
          }}
        >
          <div className={styles.eyebrow}>
            <Sparkles />
            Intelligent Business Workspace
          </div>

          <h1 className={styles.title}>
            <span>TIP X</span>
          </h1>
          <div className={styles.title}>
                <span>Intelligent Platform for Business Data</span>
          </div>




          <div className={styles.valueGrid}>
            {VALUE_ITEMS.map(
              (
                {
                  icon: Icon,
                  title,
                  description,
                },
                index,
              ) => (
                <motion.article
                  key={title}
                  className={styles.valueCard}
                  initial={{
                    opacity: 0,
                    y: 24,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.25 + index * 0.12,
                    duration: 0.55,
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.015,
                  }}
                >
                  <span className={styles.valueIcon}>
                    <Icon />
                  </span>

                  <div>
                    <h2>{title}</h2>
                    <p>{description}</p>
                  </div>
                </motion.article>
              ),
            )}
          </div>

          <div className={styles.metrics}>
            <div>
              <strong>360°</strong>
              <span>Company View</span>
            </div>

            <div>
              <strong>Real-time</strong>
              <span>Business Insight</span>
            </div>

            <div>
              <strong>Secure</strong>
              <span>Enterprise Access</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.loginShell}
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.75,
            delay: 0.15,
            ease: "easeOut",
          }}
        >
          <motion.div
            className={styles.floatingBadge}
            animate={{
              y: [0, -9, 0],
              rotate: [-1, 1, -1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <BarChart3 />
            Intelligence Ready
          </motion.div>

          <div className={styles.loginCard}>
            <div className={styles.cardGlow} />

            <div className={styles.loginHeader}>
              <div className={styles.loginIcon}>
                <Fingerprint />
              </div>

              <div>
                <p>SECURE ACCESS</p>
                <h2>Welcome back</h2>
                <span>
                  Sign in to continue to your workspace
                </span>
              </div>
            </div>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >
              <label className={styles.field}>
                <span>Email address</span>

                <div className={styles.inputWrap}>
                  <Mail className={styles.inputIcon} />

                  <input
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    type="email"
                    placeholder="name@company.com"
                    autoComplete="email"
                  />
                </div>
              </label>

              <label className={styles.field}>
                <span>Password</span>

                <div className={styles.inputWrap}>
                  <LockKeyhole
                    className={styles.inputIcon}
                  />

                  <input
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() =>
                      setShowPassword(
                        (current) => !current,
                      )
                    }
                    aria-label={
                      showPassword
                        ? "ซ่อนรหัสผ่าน"
                        : "แสดงรหัสผ่าน"
                    }
                  >
                    {showPassword ? (
                      <EyeOff />
                    ) : (
                      <Eye />
                    )}
                  </button>
                </div>
              </label>

              <div className={styles.formOptions}>
                <label className={styles.remember}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(
                        event.target.checked,
                      )
                    }
                  />

                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className={styles.forgotButton}
                >
                  Forgot password?
                </button>
              </div>

              {error ? (
                <div className={styles.error}>
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.loginButton}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      className={styles.spinner}
                    />
                    Signing in...
                  </>
                ) : (
                  <>
                    Login to Workspace
                    <ArrowRight />
                  </>
                )}
              </button>

              <div className={styles.divider}>
                <span />
                <p>Quick access</p>
                <span />
              </div>

              <Link
                href="/packages/request"
                className={styles.requestButton}
              >
                <CheckCircle2 />
                เข้าสู่หน้า Package Request Form
                <ArrowRight />
              </Link>
            </form>

            <div className={styles.securityInfo}>
              <ShieldCheck />

              <div>
                <strong>
                  Protected enterprise access
                </strong>

                <span>
                  ข้อมูลการเข้าใช้งานจะถูกจัดการตาม
                  Security Policy ขององค์กร
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className={styles.footer}>
        <span>
          © 2026 Dhipaya Insurance Intelligence
        </span>

        <div>
          <span>Privacy</span>
          <span>Security</span>
          <span>Support</span>
        </div>
      </footer>
    </main>
  );
}