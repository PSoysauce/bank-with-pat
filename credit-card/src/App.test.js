import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('switches between credit card and savings recommendations', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Venture X' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Cash back vs. points' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'How much are points worth?' })).toBeInTheDocument();
  expect(screen.getByText('1.0¢ per point', { exact: true })).toBeInTheDocument();
  expect(screen.getByText(/Cash back: 0\.5¢ per mile/)).toBeInTheDocument();
  expect(screen.getByText(/Statement credit: 0\.6¢ per point/)).toBeInTheDocument();
  expect(screen.getByText('1.2¢ per mile', { exact: true })).toBeInTheDocument();
  expect(screen.getByText('0.7¢ per point', { exact: true })).toBeInTheDocument();
  expect(screen.getByText('0.4¢ per point', { exact: true })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Savings accounts' }));

  expect(screen.getByRole('heading', { name: 'Savings Account Recommendations' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Venture X' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Cash back vs. points' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'How much are points worth?' })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open Capital One Savings Account referral link' })).toHaveAttribute(
    'href',
    'https://i.capitalone.com/Jg051Vfbx'
  );
  expect(screen.getByRole('link', { name: 'Open Capital One Checking Account referral link' })).toHaveAttribute(
    'href',
    'https://i.capitalone.com/JNgfi9Pkx'
  );
  expect(screen.getByRole('heading', { name: 'Ally High Yield Savings Account' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open Ally savings account' })).toHaveAttribute(
    'href',
    'https://www.ally.com/bank/online-savings-account/'
  );
  expect(screen.getByRole('heading', { name: 'American Express High Yield Savings Account' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open American Express savings account' })).toHaveAttribute(
    'href',
    'https://www.americanexpress.com/en-us/banking/online-savings/high-yield-savings-account/'
  );

  fireEvent.click(screen.getByRole('button', { name: 'Credit cards' }));

  expect(screen.getByRole('heading', { name: 'Venture X' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Cash back vs. points' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'How much are points worth?' })).toBeInTheDocument();
});

test('shows common investment account suggestions', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Investment accounts' }));

  expect(screen.getByRole('heading', { name: 'Investment Account Suggestions' })).toBeInTheDocument();
  const investmentTable = screen.getByRole('table', {
    name: '',
  });
  expect(investmentTable).toHaveTextContent('401(k) / 403(b)');
  expect(investmentTable).toHaveTextContent('$24,500');
  expect(investmentTable).toHaveTextContent('$11,250 at ages 60-63');
  expect(investmentTable).toHaveTextContent('Roth / Traditional IRA');
  expect(investmentTable).toHaveTextContent('$7,500 combined');
  expect(investmentTable).toHaveTextContent('$4,400');
  expect(investmentTable).toHaveTextContent('$8,750');
  expect(investmentTable).toHaveTextContent('No limit');
  expect(investmentTable).toHaveTextContent('certain Bronze or catastrophic plans may also qualify');
  expect(screen.getByText(/\$0 account fees and a \$0 minimum to open/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Explore Fidelity Roth IRA' })).toHaveAttribute(
    'href',
    'https://www.fidelity.com/retirement/roth-ira'
  );
  expect(screen.getByRole('link', { name: 'Explore Fidelity brokerage account' })).toHaveAttribute(
    'href',
    'https://www.fidelity.com/investing/brokerage-account'
  );
  expect(investmentTable).toHaveTextContent('Health Savings Account (HSA)');
  expect(investmentTable).toHaveTextContent('Triple tax advantage');
  expect(investmentTable).toHaveTextContent('Requires HSA-eligible coverage');
});
