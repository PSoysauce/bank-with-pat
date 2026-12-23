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
            aria-pressed={activeSection === 'stocks'}
            onClick={() => setActiveSection('stocks')}
          >
            Stock accounts
          </button>
        </nav>
      </header>

      <main className="App-content">
        {activeSection === 'cards' && <CreditCard />}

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
          </section>
        )}

        {activeSection === 'stocks' && (
          <section className="account-recommendations" aria-labelledby="stocks-heading">
            <h2 id="stocks-heading">Stock Account Recommendations</h2>
            <p className="coming-soon">Recommendations coming soon.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
