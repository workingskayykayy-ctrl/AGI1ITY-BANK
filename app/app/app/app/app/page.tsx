
"use client";

import { useState } from "react";

const currencies: Record<string, { symbol: string; rate: number }> = {
  USD: { symbol: "$", rate: 1 },
  GBP: { symbol: "£", rate: 0.79 },
  EUR: { symbol: "€", rate: 0.92 },
  NGN: { symbol: "₦", rate: 1450 },
  CAD: { symbol: "C$", rate: 1.38 },
  AUD: { symbol: "A$", rate: 1.52 },
  ZAR: { symbol: "R", rate: 18.1 },
  AED: { symbol: "د.إ", rate: 3.67 },
  CHF: { symbol: "CHF ", rate: 0.88 },
  JPY: { symbol: "¥", rate: 153 },
};

export default function Home() {
  const [currency, setCurrency] = useState("USD");
  const [balance] = useState(125000);
  const [showBalance, setShowBalance] = useState(true);

  const money = (amount: number) =>
    currencies[currency].symbol +
    (amount * currencies[currency].rate).toLocaleString(
      "en-US",
      { maximumFractionDigits: 2 }
    );

  return (
    <main>
      <header>
        <div className="brand">
          <div className="logo">A</div>
          <span>AGI1ITY <b>BANK</b></span>
        </div>
        <div className="demo">DEMO ACCOUNT</div>
      </header>

      <section className="welcome">
        <div>
          <p className="muted">WELCOME BACK</p>
          <h1>Good day, Alex 👋</h1>
          <p className="muted">Here's your financial overview.</p>
        </div>
        <div className="avatar">A</div>
      </section>

      <section className="balance">
        <div className="balanceTop">
          <span>Available demo balance</span>
          <button onClick={() => setShowBalance(!showBalance)}>
            {showBalance ? "Hide" : "Show"}
          </button>
        </div>

        <h2>{showBalance ? money(balance) : "••••••••"}</h2>
        <p>Simulated funds · Not real money</p>

        <div className="currency">
          <label htmlFor="currency">Display currency</label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {Object.keys(currencies).map((code) => (
              <option key={code} value={code}>{code}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="actions">
        <h3>Quick actions</h3>
        <div className="actionGrid">
          <div className="action"><span>↗</span>Transfer</div>
          <div className="action"><span>＋</span>Add money</div>
          <div className="action"><span>↙</span>Withdraw</div>
          <div className="action"><span>▤</span>History</div>
        </div>
        <p className="notice">Demo preview: these actions do not move real money.</p>
      </section>

      <section className="transactions">
        <div className="sectionTitle">
          <h3>Recent activity</h3>
          <span>Demo history</span>
        </div>

        <div className="transaction">
          <div className="transactionIcon">↗</div>
          <div className="transactionName">
            <b>Sample payment</b>
            <small>Demo transaction</small>
          </div>
          <strong>-{money(250)}</strong>
        </div>

        <div className="transaction">
          <div className="transactionIcon">＋</div>
          <div className="transactionName">
            <b>Sample credit</b>
            <small>Demo transaction</small>
          </div>
          <strong className="credit">+{money(1200)}</strong>
        </div>

        <div className="transaction">
          <div className="transactionIcon">↗</div>
          <div className="transactionName">
            <b>Online purchase</b>
            <small>Demo transaction</small>
          </div>
          <strong>-{money(85)}</strong>
        </div>
      </section>

      <footer>
        <span>AGI1ITY BANK</span>
        <p>Secure banking experience · Demonstration only</p>
      </footer>

      <style jsx>{`
        * { box-sizing: border-box; }
        main {
          min-height: 100vh;
          background: #f5f7fb;
          color: #18243a;
          padding: 28px 6%;
          font-family: Arial, sans-serif;
        }
        header, .brand, .welcome, .balanceTop, .sectionTitle,
        .transaction {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        header { max-width: 1100px; margin: auto; }
        .brand { justify-content: flex-start; gap: 12px; font-size: 21px; }
        .logo {
          background: #254cbb; color: white; width: 42px;
          height: 42px; display: grid; place-items: center;
          border-radius: 13px; font-weight: bold; font-size: 25px;
        }
        .demo {
          background: #e7edff; color: #254cbb; padding: 9px 13px;
          border-radius: 20px; font-size: 11px; font-weight: bold;
        }
        .welcome {
          max-width: 1100px; margin: 55px auto 25px;
        }
        h1 { font-size: 30px; margin: 8px 0; }
        .muted { color: #7b879b; font-size: 13px; }
        .avatar {
          background: #dce5ff; color: #254cbb; border-radius: 50%;
          width: 48px; height: 48px; display: grid;
          place-items: center; font-weight: bold; font-size: 20px;
        }
        .balance {
          max-width: 1100px; margin: auto; padding: 30px;
          border-radius: 22px; color: white;
          background: linear-gradient(120deg, #193d9b, #3869df);
          box-shadow: 0 12px 30px #244aab25;
        }
        .balanceTop { font-size: 14px; }
        button {
          background: #ffffff25; border: 1px solid #ffffff66;
          color: white; border-radius: 8px; padding: 7px 13px;
        }
        .balance h2 { font-size: 38px; margin: 24px 0 8px; }
        .balance p { color: #d9e3ff; font-size: 12px; }
        .currency {
          display: flex; align-items: center; gap: 12px;
          margin-top: 25px; font-size: 13px;
        }
        select {
          padding: 9px 12px; border: 0; border-radius: 8px;
          background: white; color: #18243a;
        }
        .actions, .transactions {
          max-width: 1100px; margin: 30px auto;
          padding: 25px; background: white; border-radius: 18px;
          box-shadow: 0 4px 18px #15284b08;
        }
        h3 { margin: 0 0 22px; font-size: 18px; }
        .actionGrid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;
        }
        .action {
          background: #f5f7fc; padding: 18px 8px;
          text-align: center; border-radius: 13px;
          font-size: 13px; color: #394a68;
        }
        .action span {
          display: block; font-size: 25px; color: #2853bd;
          margin-bottom: 9px;
        }
        .notice { color: #8b94a5; font-size: 11px; margin-top: 18px; }
        .sectionTitle span { font-size: 12px; color: #8792a5; }
        .transaction {
          justify-content: flex-start; gap: 14px;
          padding: 17px 0; border-top: 1px solid #edf0f5;
        }
        .transactionIcon {
          background: #edf2ff; color: #2853bd; border-radius: 12px;
          width: 42px; height: 42px; display: grid; place-items: center;
        }
        .transactionName { flex: 1; }
        .transactionName b, .transactionName small { display: block; }
        .transactionName b { font-size: 13px; }
        .transactionName small { color: #929bad; margin-top: 5px; font-size: 11px; }
        .transaction strong { font-size: 13px; }
        .credit { color: #15966b; }
        footer {
          text-align: center; color: #8792a5;
          font-size: 12px; padding: 20px;
        }
        footer span { color: #254cbb; font-weight: bold; }
        @media(max-width: 600px) {
          main { padding: 22px 16px; }
          .welcome { margin-top: 38px; }
          h1 { font-size: 24px; }
          .balance { padding: 23px; }
          .balance h2 { font-size: 29px; }
          .actionGrid { grid-template-columns: repeat(2, 1fr); }
          .actions, .transactions { padding: 20px; }
        }
      `}</style>
    </main>
  );
}
