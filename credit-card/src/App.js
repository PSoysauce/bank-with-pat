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
          <section
            className="account-recommendations investment-recommendations"
            aria-labelledby="investment-heading"
          >
            <h2 id="investment-heading">Investment Account Suggestions</h2>
            <p className="investment-intro">
              2026 contribution limits are subject to eligibility and plan rules. The 401(k)
              and 403(b) employee limits apply across those plans.
            </p>
            <div
              className="investment-table-container"
              role="region"
              aria-label="Investment account comparison"
              tabIndex={0}
            >
              <table className="investment-table">
                <caption>Account goals, 2026 contribution limits, and tax and liquidity features</caption>
                <thead>
                  <tr>
                    <th scope="col">Account Type</th>
                    <th scope="col">Primary Goal</th>
                    <th scope="col">2026 Annual Contribution Limit</th>
                    <th scope="col">Key Tax &amp; Liquidity Features</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">401(k) / 403(b)</th>
                    <td>Long-term retirement</td>
                    <td>
                      <strong>$24,500</strong>
                      <br />
                      +$8,000 catch-up at age 50+; $11,250 at ages 60-63 instead of $8,000.
                    </td>
                    <td>
                      Pre-tax or Roth contributions; employer matching may be available.
                      Early withdrawals are generally subject to a 10% additional tax before
                      age 59½, with exceptions.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Roth / Traditional IRA</th>
                    <td>Independent retirement</td>
                    <td>
                      <strong>$7,500 combined</strong>
                      <br />
                      +$1,100 catch-up at age 50+.
                    </td>
                    <td>
                      <strong>Roth:</strong> After-tax contributions; qualified retirement
                      withdrawals are tax-free, and original contributions can generally be
                      withdrawn without tax or penalty.
                      <br />
                      <strong>Traditional:</strong> Contributions may be deductible; income
                      limits apply in some cases, especially when covered by a workplace plan.
                      Withdrawals are generally taxable.
                      <p>
                        Fidelity lists $0 account fees and a $0 minimum to open. Online U.S.
                        stock and ETF trades have $0 commission; other investment expenses may
                        apply.
                      </p>
                      <a
                        href={referralLinks.fidelityRothIra}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Explore Fidelity Roth IRA"
                      >
                        Explore Fidelity Roth IRA
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Health Savings Account (HSA)</th>
                    <td>Healthcare &amp; retirement</td>
                    <td>
                      <strong>$4,400</strong> self-only / <strong>$8,750</strong> family
                      <br />
                      +$1,000 catch-up at age 55+.
                    </td>
                    <td>
                      <strong>Triple tax advantage:</strong> pre-tax or deductible
                      contributions, tax-free investment growth, and tax-free withdrawals for
                      qualified medical expenses. Requires HSA-eligible coverage; for 2026,
                      certain Bronze or catastrophic plans may also qualify.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Taxable Brokerage</th>
                    <td>General wealth &amp; medium-term goals</td>
                    <td><strong>No limit</strong></td>
                    <td>
                      Funded with after-tax dollars; no income caps or early withdrawal
                      penalties. Dividends and interest may be taxable, and long-term gains
                      generally receive capital-gains tax rates.
                      <p>
                        Fidelity charges $0 to open and $0 commission on online U.S. stock and
                        ETF trades; fund expenses and other fees may apply.
                      </p>
                      <a
                        href={referralLinks.fidelityBrokerage}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Explore Fidelity brokerage account"
                      >
                        Explore Fidelity brokerage account
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
