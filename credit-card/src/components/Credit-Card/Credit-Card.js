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
import MarriottBonvoy from '../../img/boundlesscard.avif'
import './Credit-Card.css'
import referralLinks from '../../links-file';
import HiltonHonors from '../../img/hilton-honors.avif'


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
                  2X Everyday Purchases
               </li>
               <li>
                  5X Cap One Flights
               </li>
               <li>
                  10X Cap One Hotels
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
                  4X Dining
               </li>
               <li>
                  4X Groceries
               </li>
               <li>
                  3X Flights
               </li>
               <li>
                  1X Other
               </li>
               <li>
                  Credits to offset annual fee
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
                  5X Flights
               </li>
               <li>
                  5X Hotels Through Amex Portal
               </li>
               <li>
                  1X Other
               </li>
               <li>
                  Centurion Lounge Access
               </li>
               <li>
                  Lots of credits to offset annual fee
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
                  5% Cash Back Rotating Quarterly Category
               </li>
               <li>
                  3% Dining & Drugstores
               </li>
               <li>
                  1% Other
               </li>
               <li>
                  5% Chase Ultimate Rewards Portal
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
                  3% Dining & Drugstores
               </li>
               <li>
                  1.5% All Other Purchases
               </li>
               <li>
                  5% Chase Ultimate Rewards Portal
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
                  2X United
               </li>
               <li>
                  2 United Club Passes / Year
               </li>
               <li>
                  Free Checked Bag for you and companion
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
                  3X Marriott Bonvoy
               </li>
               <li>
                  2X Travel Purchases and all other purchases
               </li>
               <li>
                  Free Night Stay up to 35,000 points on card anniversary.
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
                  2% All Purchases (redeem into investment account)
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
                  7X Hilton Hotels
               </li>
               <li>
                  5X Dining
               </li>
               <li>
                  5X Groceries
               </li>
               <li>
                  5X Gas
               </li>
               <li>
                  3X Everything Else
               </li>
            </ul>
            <a href={referralLinks.hiltonHonors} className="btn btn-primary">Apply Now</a>
         </div>
      </div>

   </CreditCardWrapper >
);

CreditCard.propTypes = {};

CreditCard.defaultProps = {};

export default CreditCard;
