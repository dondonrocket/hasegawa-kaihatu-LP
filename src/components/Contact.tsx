"use client";

import { useState, type FormEvent } from "react";
import styles from "./Contact.module.css";

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();

    if (!name || !email || !message) {
      setError("お名前・メールアドレス・お問い合わせ内容は必須です。");
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setError("メールアドレスの形式をご確認ください。");
      return;
    }
    setError("");
    setSent(true);
  }

  function handleReset() {
    setSent(false);
    setError("");
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.blobLime} />
      <div className={styles.blobSky} />

      <div className={styles.container}>
        <div className={styles.heading}>
          <div className={styles.label}>Contact</div>
          <h2 className={styles.h2}>お問い合わせ</h2>
          <p className={styles.lead}>
            ご相談は無料です。どんな小さなことでも、お気軽にどうぞ。
            <br />
            順次ご返信します（お返事に数日いただく場合があります）。
          </p>
        </div>

        {sent ? (
          <div className={styles.thanksCard}>
            <div className={styles.checkCircle}>
              <span className={styles.checkMark}>✓</span>
            </div>
            <h3 className={styles.thanksTitle}>送信ありがとうございました</h3>
            <p className={styles.thanksBody}>
              内容を確認のうえ、担当者よりご連絡いたします。
            </p>
            <button
              type="button"
              onClick={handleReset}
              className={styles.resetButton}
            >
              続けて入力する
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.row}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  お名前 <span className={styles.required}>*</span>
                </span>
                <input
                  name="name"
                  type="text"
                  placeholder="山田 太郎"
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>会社名</span>
                <input
                  name="company"
                  type="text"
                  placeholder="株式会社〇〇"
                  className={styles.input}
                />
              </label>
            </div>

            <label className={styles.fieldFull}>
              <span className={styles.fieldLabel}>
                メールアドレス <span className={styles.required}>*</span>
              </span>
              <input
                name="email"
                type="email"
                placeholder="example@company.co.jp"
                className={styles.input}
              />
            </label>

            <label className={styles.fieldFull}>
              <span className={styles.fieldLabel}>ご相談の種類</span>
              <select name="topic" className={styles.input}>
                <option>HP制作について</option>
                <option>アプリ開発について</option>
                <option>DX・業務効率化の相談</option>
                <option>その他</option>
              </select>
            </label>

            <label className={styles.fieldFull}>
              <span className={styles.fieldLabel}>
                お問い合わせ内容 <span className={styles.required}>*</span>
              </span>
              <textarea
                name="message"
                rows={5}
                placeholder="ご相談内容をご記入ください"
                className={`${styles.input} ${styles.textarea}`}
              />
            </label>

            {error && <div className={styles.error}>{error}</div>}

            <button type="submit" className={styles.submitButton}>
              この内容で送信する
            </button>

            <p className={styles.note}>
              送信いただいた個人情報は、お問い合わせ対応の目的にのみ利用します。
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
