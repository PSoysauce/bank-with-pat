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
  expect(screen.getByRole('heading', { name: 'Company 401(k)' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Roth IRA' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Brokerage Account' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Health Savings Account (HSA)' })).toBeInTheDocument();
  expect(screen.getByText(/HSA-eligible high-deductible health plan/)).toBeInTheDocument();
});
