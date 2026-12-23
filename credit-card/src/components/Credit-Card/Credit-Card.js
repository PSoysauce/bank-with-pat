import React from 'react';
import PropTypes from 'prop-types';
import { CreditCardWrapper } from './Credit-Card.styled';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import VentureX from '../../img/cap-one-venture-x.png'
import FreedomFlex from '../../img/chase_freedom_flex.png'
import FreedomUnlim from '../../img/chase_freedom_unlimited.png'
import SapphirePref from '../../img/chase_sapphire_preferred.png'
import UnitedExplorer from '../../img/chase_united_explorer_card.png'
import Bilt from '../../img/WF_Bilt.png'
import SapphireRes from '../../img/chase_sapphire_reserve.png'
import Plat from '../../img/amex-plat.png'
import FidelityVisa from '../../img/fidelity-visa.png'
import Robinhood from '../../img/robinhood-card.png'
import Rise from '../../img/rise_card_sel.png'
import Gold from '../../img/amex-gold.png'
import MarriottBonvoy from '../../img/boundless-cardart.png'
import './Credit-Card.css'
import referralLinks from '../../links-file';
import HiltonHonors from '../../img/hilton-honors.avif'
import PrimeVisa from '../../img/primevisa.png'


const CreditCard = () => (
   <CreditCardWrapper>
      {/* Venture X */}
      <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={VentureX} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Venture X</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $395</p>
            <ul className="card-benefits">
               <li>
                  Earn 2X miles on everyday purchases.
               </li>
               <li>
                  Earn 5X miles on flights and vacation rentals booked through Capital One Travel, and 10X on hotels and rental cars booked there.
               </li>
               <li>
                  Annual-fee offsets: $300 annual travel credit through Capital One Travel and 10,000 anniversary miles worth $100 toward travel.
               </li>
               <li>
                  Up to $120 toward Global Entry or TSA PreCheck application fees every four years; Capital One Lounge and Priority Pass access are also included.
               </li>
            </ul>
            <a href={referralLinks.ventureX} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

      {/* Bilt MasterCard */}
      {/* <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={Bilt} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Bilt MasterCard</h5>
            <ul className="card-benefits">
               <li>
                  1X Rent
               </li>
               <li>
                  1st of month 6X Dining, 4X Travel, 2X Other
               </li>
               <li>
                  Rest of Month 3X Dining, 2X Travel, 1X Other
               </li>
            </ul>
            <a href={referralLinks.bilt} className="btn btn-primary">Apply Now</a>
         </div>
      </div> */}

      {/* Amex Gold  */}
      <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={Gold} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Amex Gold</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $325</p>
            <ul className="card-benefits">
               <li>
                  Earn 4X points at restaurants worldwide (up to $50,000 per year) and at U.S. supermarkets (up to $25,000 per year, then 1X).
               </li>
               <li>
                  Earn 3X points on flights booked directly with airlines or through Amex Travel, and 5X on prepaid hotels booked through Amex Travel.
               </li>
               <li>
                  Credits: up to $120 dining ($10 monthly at select restaurants), $120 Uber Cash ($10 monthly), $100 Resy ($50 per half-year), and $84 Dunkin' ($7 monthly). Enrollment and eligible-purchase requirements apply.
               </li>
               <li>
                  The Hotel Collection: a $100 property credit on eligible stays of two nights or more booked through Amex Travel. Terms apply.
               </li>
            </ul>
            <a href={referralLinks.amexGold} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

      {/* Amex Platinum */}
      <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={Plat} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Amex Platinum</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $895</p>
            <ul className="card-benefits">
               <li>
                  Earn 5X points on flights booked directly with airlines or through Amex Travel (up to $500,000 per year), and prepaid hotels booked through Amex Travel; earn 1X on other purchases.
               </li>
               <li>
                  Global Lounge Collection access includes Centurion Lounges, Priority Pass (enrollment required), and up to 10 Delta Sky Club visits when flying on an eligible Delta flight.
               </li>
               <li>
                  Credits include up to $600 for prepaid Fine Hotels + Resorts or Hotel Collection bookings ($300 each half-year), $200 in airline incidental fees on one selected airline, $200 Uber Cash, $120 Uber One, and $219 CLEAR+. Restrictions apply.
               </li>
               <li>
                  Additional credits: up to $400 Resy, $300 digital entertainment, $300 lululemon, $155 Walmart+, and $200 toward an Oura Ring. Enrollment and eligible-purchase requirements apply; credits only offset the fee when used.
               </li>
            </ul>
            <a href={referralLinks.amexPlatinum} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

       {/* Chase Saphire Preferred */}
       {/* <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={SapphirePref} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Sapphire Preferred</h5>
            <ul className="card-benefits">
               <li>
                  3X Dining
               </li>
               <li>
                  2X Travel
               </li>
               <li>
                  5X Chase Portal Hotel & Car Rental
               </li>
               <li>
                  $50 Hotel Credit Through Chase Portal
               </li>
               <li>
                  Points Worth 25% when redeemed for travel
               </li>
            </ul>
            <a href={referralLinks.chaseSapphire} className="btn btn-primary">Apply Now</a>
         </div>
      </div> */}

       {/* Chase Freedom Flex*/}
       <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={FreedomFlex} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Freedom Flex</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $0</p>
            <ul className="card-benefits">
               <li>
                  Earn 5% cash back in activated rotating quarterly categories on up to $1,500 in combined purchases each quarter.
               </li>
               <li>
                  Earn 5% on travel booked through Chase Travel, 3% on dining (including takeout and eligible delivery) and drugstores, and 1% on other purchases.
               </li>
               <li>
                  No foreign transaction fees.
               </li>
            </ul>
            <a href={referralLinks.chaseFreedomFlex} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

      {/* Chase Freedom Unlimited */}
      <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={FreedomUnlim} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Freedom Unlimited</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $0</p>
            <ul className="card-benefits">
               <li>
                  Earn 5% cash back on travel booked through Chase Travel.
               </li>
               <li>
                  Earn 3% on dining (including takeout and eligible delivery) and drugstores, plus 1.5% on all other purchases.
               </li>
            </ul>
            <a href={referralLinks.chaseFreedomUnlimited} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

      {/* <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={SapphireRes} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Sapphire Reserve</h5>
            <ul className="card-benefits">
               <li>
                  3X Dining & Travel
               </li>
               <li>
                  1X Other
               </li>
               <li>
                  Points Worth 50% when redeemed for travel
               </li>
               <li>
                  $300 Travel Credit
               </li>
            </ul>
            <a href={referralLinks.chaseSapphire} className="btn btn-primary">Apply Now</a>
         </div>
      </div>  */}


      {/* Chase United Card */}
      <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={UnitedExplorer} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">United Explorer</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $0 intro year, then $150</p>
            <ul className="card-benefits">
               <li>
                  Earn 9 total miles per $1 on eligible United flights (6X as a MileagePlus member plus 3X from the card; Basic Economy may differ), 3X on other eligible United purchases, 2X on dining and directly booked hotel stays, and 1X on other purchases.
               </li>
               <li>
                  Includes two United Club one-time passes per year, a free first checked bag for you and one companion on eligible United flights, and 25% back on eligible United inflight purchases.
               </li>
               <li>
                  Annual credits: up to $100 for United Hotels, $60 for rideshare (enrollment required), $50 in United TravelBank for eligible Avis or Budget rentals, and $100 for JSX flights. Also receive up to $120 for Global Entry, TSA PreCheck, or NEXUS every four years.
               </li>
               <li>
                  Spend-based extras include $100 in United TravelBank after $10,000 in yearly purchases and a 10,000-mile award-flight discount after $20,000 in yearly purchases.
               </li>
            </ul>
            <a href={referralLinks.united} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

      {/* Chase United Card */}
      <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={MarriottBonvoy} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Marriott Bonvoy Boundless</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $95</p>
            <ul className="card-benefits">
               <li>
                  Earn 6X points at participating Marriott hotels (up to 17X total with Marriott Bonvoy base and Silver Elite points).
               </li>
               <li>
                  Earn 3X on combined grocery, gas, and dining purchases up to $6,000 per year, and 2X on other purchases.
               </li>
               <li>
                  An annual Free Night Award after your account anniversary, redeemable at properties costing up to 35,000 points. Its value depends on the hotel and dates, but may help offset the annual fee.
               </li>
               <li>
                  Includes automatic Silver Elite status and 15 Elite Night Credits each calendar year. A limited-time offer through June 30, 2027 provides up to $100 in airline statement credits after $500 in eligible airline purchases ($50 each half-year).
               </li>
            </ul>
            <a href={referralLinks.marriottBoundless} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

       {/* Freedom Rise
       <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={Rise} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Freedom Rise</h5>
            <ul className="card-benefits">
               <li>
                  1.5% All Purchases
               </li>
               <li>
                  Good first credit card for students
               </li>
            </ul>
            <a href="https://www.referyourchasecard.com/18N/1X4GFCLXM0" className="btn btn-primary">Apply Now</a>
         </div>
      </div> */}

       {/* Fidelity Visa */}
     <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={FidelityVisa} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Fidelity Visa</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $0</p>
            <ul className="card-benefits">
               <li>
                  Earn unlimited 2% cash back on purchases when rewards are deposited into an eligible Fidelity account.
               </li>
               <li>
                  No annual or foreign transaction fees; includes up to $100 in rewards toward a Global Entry or TSA PreCheck application.
               </li>
            </ul>
            <a href="https://www.fidelity.com/spend-save/visa-signature-card" className="btn btn-primary">Apply Now</a>
         </div>
      </div>

     {/* Amex Hilton Honors */}
     <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={HiltonHonors} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Hilton Honors</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $0</p>
            <ul className="card-benefits">
               <li>
                  Earn 7X points on eligible purchases directly with Hilton hotels and resorts.
               </li>
               <li>
                  Earn 5X at U.S. restaurants, supermarkets, and gas stations, and 3X on other eligible purchases.
               </li>
               <li>
                  Includes complimentary Hilton Honors Silver status and no foreign transaction fees.
               </li>
            </ul>
            <a href={referralLinks.hiltonHonors} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

      {/* Prime Visa */}
     <div className="card w-50 card text-white bg-dark mb-3">
         <img className="card-img-top" src={PrimeVisa} alt="Card image cap"></img>
         <div className="card-body">
            <h5 className="card-title">Prime Visa</h5>
            <p className="annual-fee-banner"><strong>Annual fee:</strong> $0 (need prime membership) </p>
            <ul className="card-benefits">
               <li>
                  Earn 5% back at Amazon.com
               </li>
               <li>
                  2% back at gas stations, restaurants, and on local transit
               </li>
               <li>
                  1% everything else
               </li>
            </ul>
            <a href={referralLinks.primeVisa} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

   </CreditCardWrapper >
);

CreditCard.propTypes = {};

CreditCard.defaultProps = {};

export default CreditCard;
