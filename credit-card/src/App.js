import { useState } from 'react';
import './App.css';
import CreditCard from './components/Credit-Card/Credit-Card';
import referralLinks from './links-file';

function App() {
  const [activeSection, setActiveSection] = useState('cards');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Patrick's Recommendations</h1>
        <nav className="recommendation-switcher" aria-label="Recommendation categories">
          <button
            type="button"
            aria-pressed={activeSection === 'cards'}
            onClick={() => setActiveSection('cards')}
          >
            Credit cards
          </button>
          <button
            type="button"
            aria-pressed={activeSection === 'savings'}
            onClick={() => setActiveSection('savings')}
          >
            Savings accounts
          </button>
          <button
            type="button"
            aria-pressed={activeSection === 'investments'}
            onClick={() => setActiveSection('investments')}
          >
            Investment accounts
          </button>
        </nav>
      </header>

      <main className="App-content">
        {activeSection === 'cards' && (
          <>
            <section className="rewards-comparison" aria-labelledby="rewards-comparison-heading">
              <h2 id="rewards-comparison-heading">Cash back vs. points</h2>
              <p>
                <strong>Cash back</strong> returns a straightforward percentage of your
                spending as money or a statement credit, so its value is usually easy to
                understand.
              </p>
              <p>
                <strong>Points and miles</strong> can be redeemed in different ways, such as
                travel, cash back, or partner rewards. Their value depends on the program and
                how you redeem them.
              </p>
              <p>
                A rate like 3X points is not automatically the same as 3% cash back. At
                1¢ per point, 3X is about 3% in value; at a lower point value, it is worth
                less.
              </p>
            </section>
            <section className="ecosystem-values" aria-labelledby="ecosystem-values-heading">
              <h2 id="ecosystem-values-heading">How much are points worth?</h2>
              <p className="ecosystem-values-intro">
                These are common redemption baselines, not guaranteed cash values. Travel
                partners and award bookings can change a point's value.
              </p>
              <div className="ecosystem-value-grid">
                <article className="ecosystem-value-card">
                  <h3>Chase Ultimate Rewards</h3>
                  <p><strong>1.0¢ per point</strong> when redeemed for cash back. Travel and transfer-partner value varies.</p>
                </article>
                <article className="ecosystem-value-card">
                  <h3>Capital One Miles</h3>
                  <p>
                    <strong>Cash back: 0.5¢ per mile</strong>. Eligible travel purchases are
                    worth 1.0¢ per mile; transfer-partner value varies.
                  </p>
                </article>
                <article className="ecosystem-value-card">
                  <h3>Amex Membership Rewards</h3>
                  <p>
                    <strong>Statement credit: 0.6¢ per point</strong>. Flights booked through
                    Amex Travel are about 1.0¢ per point; other redemption values vary.
                  </p>
                </article>
                <article className="ecosystem-value-card">
                  <h3>United MileagePlus</h3>
                  <p><strong>1.2¢ per mile</strong></p>
                </article>
                <article className="ecosystem-value-card">
                  <h3>Marriott Bonvoy</h3>
                  <p><strong>0.7¢ per point</strong></p>
                </article>
                <article className="ecosystem-value-card">
                  <h3>Hilton Honors</h3>
                  <p><strong>0.4¢ per point</strong></p>
                </article>
              </div>
            </section>
            <CreditCard />
          </>
        )}

        {activeSection === 'savings' && (
          <section className="account-recommendations" aria-labelledby="savings-heading">
            <h2 id="savings-heading">Savings Account Recommendations</h2>
            <article className="account-recommendation">
              <h3>Capital One Savings Account</h3>
              <a
                href={referralLinks.capitalOneSavings}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Capital One Savings Account referral link"
              >
                Open referral link
              </a>
            </article>
            <article className="account-recommendation">
              <h3>Capital One Checking Account</h3>
              <a
                href={referralLinks.capitalOneChecking}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Capital One Checking Account referral link"
              >
                Open referral link
              </a>
            </article>
            <article className="account-recommendation">
              <h3>Ally High Yield Savings Account</h3>
              <a
                href={referralLinks.allySavings}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Ally savings account"
              >
                Open account
              </a>
            </article>
            <article className="account-recommendation">
              <h3>American Express High Yield Savings Account</h3>
              <a
                href={referralLinks.amexSavings}
                target="_blank"
                rel="noreferrer"
                aria-label="Open American Express savings account"
              >
                Open account
              </a>
            </article>
          </section>
        )}

        {activeSection === 'investments' && (
          <section className="account-recommendations" aria-labelledby="investment-heading">
            <h2 id="investment-heading">Investment Account Suggestions</h2>
            <article className="account-recommendation">
              <h3>Company 401(k)</h3>
              <p>
                A workplace retirement plan funded through payroll. Consider contributing
                enough to receive the full employer match, if offered; plan fees and vesting
                rules vary.
              </p>
            </article>
            <article className="account-recommendation">
              <h3>Roth IRA</h3>
              <p>
                An individual retirement account funded with after-tax dollars. Qualified
                withdrawals in retirement can be tax-free; eligibility and contribution limits
                apply.
              </p>
            </article>
            <article className="account-recommendation">
              <h3>Brokerage Account</h3>
              <p>
                A flexible taxable account for investing outside retirement accounts. Dividends,
                interest, and realized gains may be taxable.
              </p>
            </article>
            <article className="account-recommendation">
              <h3>Health Savings Account (HSA)</h3>
              <p>
                Available to people enrolled in an HSA-eligible high-deductible health plan.
                Contributions and growth can receive tax advantages when used for qualified
                medical expenses; annual limits apply.
              </p>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
