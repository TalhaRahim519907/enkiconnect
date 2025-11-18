import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from '../../components/footer/Footer'
import Navbar from '../../components/navbar/Navbar'

import './terms.css'

const Terms = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <Navbar />
      <div className='componentFirst'>
        <div className='componentSecond'>
          <div className='termsContainer'>
            <div className='termsTitle'>Website and Application Terms and Conditions for Enki Connect</div>

            <div className='termsText'>
              By visiting or using this Website and Application You agree to be bound by these Terms.
              We may change these Terms at any time and will post the changes on the Website and Application.
              If You disagree with the changes then You must stop visiting and using this Website and Application.{' '}
            </div>
            <div className='terms'>
              <div className='termsMainTitle'>DEFINITIONS</div>
              <div className='termsMainText'>In these Terms, the following words have the following meanings:</div>
              <div className='termsMainText'>
                <span className='termsBold'>Advisor: </span>a User that offers their services through the
                Enki Connect platform to Seeker’s.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Consequential Loss: </span>
                means any loss, damage or expense recoverable at law:
              </div>
              <div className='termsMainText'>
                (a) other than a loss, damage or expense that would be suffered or incurred by any person in a
                similar situation to the person suffering or incurring the loss, damage or expense; or
              </div>
              <div className='termsMainText'>
                (b) which is a loss of:
                <ul className='termsListContainer'>
                  <li className='termsList'>opportunity or goodwill;</li>
                  <li className='termsList'>profits, anticipated savings or business;</li>
                  <li className='termsList'>data; or</li>
                  <li className='termsList'>value of any equipment,</li>
                </ul>
              </div>
              <div className='termsMainText'>
                and any costs or expenses incurred in connection with the foregoing.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Seeker: </span>a user of the platform wanting to procure services
                through the Enki Connect platform.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Our IP: </span>
                means intellectual property owned or licensed by Us relating to Our Website and Application,
                Products or Services, including the text, graphics, logos, icons, the software and any other
                material underlying or forming part of this Website and Application or Our Products or Services
                and includes any rights to that intellectual property, including any copyright,
                trade or service mark, trade or business name, logos and any other distinctive brand features,
                design, patent, semiconductor or circuit layout right, computer code
                (including source, library, object, and executable code), inventions and logical sequences,
                in all cases whether registered or unregistered and anywhere in the world.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Privacy Statement: </span>
                means Our Privacy Statement available at{' '}
                <a href='www.enkiconnect.co/privacy'>www.enkiconnect.co/privacy</a>.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Non-excusable Condition: </span>
                means any implied condition, warranty or guarantee in a contract, the exclusion of which would
                contravene the law or cause any part of the contract to be void.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Products: </span>
                means any products provided to by Us via this Website and Application.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Services: </span>
                means any services, features or functionalities provided to You by Us via this Website and Application.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Users: </span>
                users are those that utlitise the platform, defined as Advisors and Seekers in this section.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Website and Application: </span>means this Website and
                Application available at <a href='www.enkiconnect.co'>www.enkiconnect.co</a>.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>We, Us and Our: </span>
                means Enki Connect.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>You: </span>
                means you as an individual and <span className='termsBold'>Your</span> has a corresponding meaning.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>ACCESS AND USE OF THE WEBSITE AND APPLICATION</span>
              </div>
              <div className='termsMainText'>
                You agree to access and use the Website and Application and any Products and
                Services in accordance with these Terms and all applicable laws.
              </div>
              <div className='termsMainText'>
                We grant You the right to access and use the Services via the Website and Application.
                This right is non-exclusive, non-transferable, and subject to these Terms
                (which may be amended from time to time) and all other terms and conditions are
                expressly excluded unless otherwise agreed in writing.
              </div>
              <div className='termsMainText'>You may:</div>
              <div className='termsMainText'>
                • temporarily download one copy of the Website and Application content for personal,
                non-commercial transitory viewing only.
              </div>
              <div className='termsMainText'>You may not:</div>
              <div className='termsMainText'>
                • Archive, copy, reproduce, distribute, modify, display, publish, license,
                create adaptations or derivative works from, offer for sale or use (except as expressly
                authorised under these Terms) any of the Website and Application content;
              </div>
              <div className='termsMainText'>
                • Circumvent, remove, alter, disable, deactivate or otherwise interfere with any
                security-related features of the Website and Application;
              </div>
              <div className='termsMainText'>
                •	Use any automated tools or mechanisms including any robot, spider or scraper to access
                the Website and Application or insert any code or manipulate the Website and Application;
              </div>
              <div className='termsMainText'>
                •	Reverse engineer, disassemble or decompile any software or software processes
                in relation to the Website and Application;
              </div>
              <div className='termsMainText'>
                •	Use the Website and Application content for any commercial purpose,
                or for any public display (commercial or non-commercial);
              </div>
              <div className='termsMainText'>
                • Remove any copyright or other proprietary notices on the Website and Application;
              </div>
              <div className='termsMainText'>
                •	Install any viruses, worms, malware or other harmful or destructive software or
                thing that may impair the functionality of the Website and Application or the ability
                of others to access and use the Website and Application, Products or Services.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>OUR ROLE AND OBLIGATIONS</span>
              </div>
              <div className='termsMainText'>Enki Connect’s roles and obligations are as follows:</div>
              <div className='termsMainText'>
                • Enki Connect provides the Enki Connect Website and Application only, enabling Users
                to publish and promote their services.
              </div>
              <div className='termsMainText'>
                • Enki Connect only permits individuals over 18 years of age to become Users.
              </div>
              <div className='termsMainText'>
                • Users must be natural persons, but can specify within their account description
                that they represent a business entity.
              </div>
              <div className='termsMainText'>
                • At its absolute discretion, Enki Connect may refuse to allow any person to register
                or create an account with Enki Connect or cancel or suspend or modify any existing account
                including if Enki Connect reasonably forms the view that a User's conduct (including a breach of this Agreement)
                is detrimental to the operation of the Enki Connect Platform and Website and Application.
              </div>
              <div className='termsMainText'>
                • Registering and creating an account with Enki Connect is free.
              </div>
              <div className='termsMainText'>
                • Enki Connect accepts no liability for any aspect of the Seeker and Advisor interaction,
                including but not limited to the description, performance or delivery of Services.
              </div>
              <div className='termsMainText'>
                • Enki Connect has no responsibility and makes no warranty as to the truth or accuracy of any
                aspect of any information provided by Users, including, but not limited to, the ability of
                Advisors to perform tasks or supply items, or the honesty or accuracy of any
                information provided by Seekers or the Seekers’ ability to pay for the Services requested.
              </div>
              <div className='termsMainText'>
                • Except for liability in relation to any Non-excludable Condition, the Enki Connect Service
                is provided on an "as is" basis, and without any warranty or condition, express or implied.
                To the extent permitted by law, we and our suppliers specifically disclaim any implied
                warranties of title, merchantability, fitness for a particular purpose and non-infringement.
              </div>
              <div className='termsMainText'>
                • Enki Connect has no obligation to any User to assist or involve itself in any
                dispute between Users, although may do so to improve User experience.
              </div>
              <div className='termsMainText'>
                • You understand and agree that Enki Connect does not undertake any investigation in
                relation to any Advisor or third-party service Advisor before they are admitted to the
                platform, including criminal checks, verification of qualification or license held,
                or any character or other checks of the suitability of a Advisor or third party service
                Advisor to perform any task which they may claim to be able to provide on the platform.
                You understand and agree that you are solely responsible for conducting any appropriate
                background checks and obtaining references, licenses, certifications, or proof of insurance
                prior to engaging a Advisor to perform services. You further understand and agree that you
                are solely responsible for making your own evaluations, decisions and assessments about
                choosing a Advisor. You agree to assume all risks and you agree to expressly release,
                indemnify and hold harmless Enki Connect from any and all loss, liability,
                injury, death, damage, or costs arising or in any way related to the services.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>OUR OPTIONS</span>
              </div>
              <div className='termsMainText'>Under these Terms, We may:</div>
              <div className='termsMainText'>
                • Edit or remove any content, features or functionality of the Website and Application;
              </div>
              <div className='termsMainText'>• Monitor Your use of the Website and Application;</div>
              <div className='termsMainText'>If You breach these Terms, We may:</div>
              <div className='termsMainText'>
                • Suspend or terminate Your use of the Website and Application; and/or
              </div>
              <div className='termsMainText'>• Take legal action against You.</div>
              <div className='termsMainText'>
                We may terminate access to the Website and Application at any time without notice.
                Our No Warranty/Disclaimers and Limitation of Liability will survive such termination.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>USER OBLIGATIONS</span>
              </div>

              <div className='termsMainText'>• You will at all times:</div>
              <div className='termsMainText'>
                (a) comply with this Agreement (including all Policies) and all applicable laws and regulations;
              </div>
              <div className='termsMainText'>(b) only post accurate information on the Enki Connect Platform;</div>
              <div className='termsMainText'>
                (c) ensure that You are aware of any laws that apply to You as a Advisor or Seeker,
                or in relation to using the Enki Connect Platform.
              </div>
              <div className='termsMainText'>
                • You agree that any content (whether provided by Enki Connect, a User or a third party) on the Enki Connect
                Platform may not be used on third party sites or for other business purposes without Enki Connect's prior permission.
              </div>
              <div className='termsMainText'>
                • You must not use the Enki Connect Platform for any illegal or immoral purpose.
              </div>
              <div className='termsMainText'>
                • You must maintain control of Your Enki Connect account at all times. This includes not allowing others
                to use Your account, or by transferring or selling Your account or any of its content to another person.
              </div>
              <div className='termsMainText'>
                • You grant Enki Connect an unrestricted, worldwide, royalty-free license to use, reproduce,
                modify and adapt any content and information posted on the Enki Connect Platform for the purpose of
                publishing material on the Enki Connect Platform and as otherwise may be required to provide
                the Enki Connect Service, for the general promotion of the Enki Connect Service, and as permitted by this Agreement.
              </div>
              <div className='termsMainText'>
                • You agree that any information posted on the Enki Connect Platform must not, in any way
                whatsoever, be potentially or actually harmful to Enki Connect or any other person.
                Harm includes, but is not limited to, economic loss that will or may be suffered by Enki Connect.
              </div>
              <div className='termsMainText'>
                • Without limiting any provision of this Agreement, any information You supply to Enki
                Connect or publish must be up to date and kept up to date and must not:
              </div>
              <div className='termsMainText'>(a) be false, inaccurate or misleading or deceptive;</div>
              <div className='termsMainText'>
                (b) be fraudulent or involve the sale of counterfeit or stolen items;
              </div>
              <div className='termsMainText'>
                (c) infringe any third party's copyright, patent, trademark, trade secret or other proprietary rights or
                intellectual property rights, rights of publicity, confidentiality or privacy;
              </div>
              <div className='termsMainText'>
                (d) violate any applicable law, statute, ordinance or regulation (including, but not
                limited to, those governing export and import control, consumer protection,
                unfair competition, criminal law, antidiscrimination and trade practices/fair trading laws);
              </div>
              <div className='termsMainText'>(e) be defamatory, libelous, threatening or harassing;</div>
              <div className='termsMainText'>
                (f) be obscene or contain any material that, in Enki Connect's sole and absolute discretion,
                is in any way inappropriate or unlawful,
                including, but not limited to obscene, inappropriate or unlawful images; or
              </div>
              <div className='termsMainText'>
                (g) contain any malicious code, data or set of instructions that intentionally or
                unintentionally causes harm or subverts the intended function of any Enki Connect Platform,
                including, but not limited to viruses, trojan horses, worms, time bombs, cancelbots, easter
                eggs or other computer programming routines that may damage, modify, delete, detrimentally
                interfere with, surreptitiously intercept, access without authority or expropriate any system,
                data or Personal Information.
              </div>
              <div className='termsMainText'>
                • Enki Connect Platform may from time to time engage location-based or map-based functionality.
                The Enki Connect Platform may display the location of Advisors and Seekers to persons browsing
                the Enki Connect Platform. A User should never disclose personal details such as the User's full name,
                street number, phone number or email address in a Task or in any other public communication on the
                Enki Connect Platform. Should any user provide their personal details,
                Enki Connect reserves the right to remove a User’s account permanently from the Enki connect platform.
              </div>
              <div className='termsMainText'>
                • If You are an Advisor, You must have the right to provide Services under a Service Contract and to
                work in the jurisdiction where the Services are performed. You must comply with tax and regulatory
                obligations in relation to any payment (including Advisor Funds) received under a Service Contract.
              </div>
              <div className='termsMainText'>
                • You must not, when supplying Services, charge a Seeker any fees on top of the Advisor Funds
                or pay them directly for services outside of the Enki connect platform. Should any user engage in direct payments,
                Enki connect reserves the right to permanently remove the User/s from the platform.
              </div>
              <div className='termsMainText'>
                • You must not request payments outside of the Enki Connect Platform from the Seeker
                for the Services except to the extent permitted by clauses within this section and only if the Enki Connect Platform
                does not facilitate the reimbursement via the Payment Account of costs considered in the next clause.
              </div>
              <div className='termsMainText'>
                • If a Seeker agrees to pay some costs of completing the Services (such as equipment to complete the Services),
                the Seeker is solely responsible for obtaining any reimbursement from the Advisor.
                Enki Connect advises Seekers not to agree to incur costs in advance of receiving
                the payment for these costs, unless the Seeker is confident the Advisor will reimburse the costs promptly.
              </div>
              <div className='termsMainText'>
                • For the proper operation of the Enki Connect Platform (including insurance, proper pricing and
                compliance with Policies), the Advisor must ensure that, if it subcontracts any part of the performance
                of the Services to a third party in accordance with a service Contract, then that third party
                must also be a registered User of the Enki Connect Platform.
              </div>
              <div className='termsMainText'>
                • If Enki Connect determines at its sole discretion that You have breached any obligation
                under this clause or that You have breached one or more Service Contracts, it reserves the
                rights to remove any content You have submitted to the Enki Connect Service or cancel or suspend
                Your account and/or any Service Contracts.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>FEES</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Upon the creation of a Service Contract, the Seeker and Advisor each owes Enki Connect the
                    respective portion of the Service Fee. The Service Fee will automatically be deducted from the
                    Agreed Price held in the Payment Account. The Service fee is 15% of the payment price
                    of a given service or package.
                  </li>
                  <li className='termsList'>
                    If the Task requires an Advisor to incur costs in completing the Services, the cost
                    incurred will not be included in any calculation of Fees.
                  </li>
                  <li className='termsList'>
                    All Fees and charges payable to Enki Connect are non-cancellable and non-refundable,
                    save for Your rights under any Non-Excludable Conditions.
                  </li>
                  <li className='termsList'>
                    If Enki Connect introduces a new service on the Enki Connect Platform, the Fees
                    applying to that service will be payable as from the launch of the service.
                  </li>
                  <li className='termsList'>
                    Enki Connect may set-off any Fees against any Advisor Funds or other
                    amounts held by Enki Connect on behalf of a User.
                  </li>
                  <li className='termsList'>
                    Enki Connect may restrict a User's account until all Fees have been paid.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>PAYMENTS AND REFUNDS</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    If the Service Contract is cancelled for any reason (by an Advisor, a Seeker or under this Agreement)
                    prior to the commencement of the Service Contract, then if Enki Connect is reasonably satisfied that the
                    Agreed Price should be returned to the Seeker then the Agreed Price will be refunded to the Seeker as
                    Stored Value by the User who the cancellation of the Service Contract is attributable to under
                    the clauses in this section.
                  </li>
                  <li className='termsList'>
                    Enki Connect may decide in its absolute discretion to refund the Agreed Price back onto the
                    Seeker's original payment method instead of Stored Value.
                  </li>
                  <li className='termsList'>
                    Cancellation of a Service Contract will be attributable to the Seeker where:
                  </li>
                </ul>
              </div>
              <div className='termsMainText'>
                (a) the Advisor and the Seeker mutually agree to cancel the Service Contract; or
              </div>
              <div className='termsMainText'>
                (b) following reasonable but unsuccessful attempts by an Advisor to contact a Seeker to perform the
                Service Contract, the Service Contract is cancelled by the Advisor; or
              </div>
              <div className='termsMainText'>(c) the Seeker cancels the Service Contract. </div>
              <div className='termsMainText'>
                (d) Or where the Seeker is in breach of the terms and conditions herein.
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    A Cancellation of a Service Contract will be attributable to an Advisor where:
                  </li>
                </ul>
              </div>
              <div className='termsMainText'>
                (a) the Advisor cancels the Service Contract or fails to carry out the Service
                within a reasonable timeframe or to a reasonable standard;
              </div>
              <div className='termsMainText'>
                (b) Or where the Advisor is in breach of the terms and conditions herein.
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Enki Connect may take up to 14 days to return the Agreed Price to the Seeker.
                  </li>
                  <li className='termsList'>
                    If, for any reason, the Seeker Funds cannot be transferred or otherwise made to the Advisor or
                    returned to the Seeker (as the case may be) or no claim is otherwise made for the Seeker Funds,
                    the Advisor Funds will remain in the Payment Account until paid or otherwise for up to three months
                    from the date the Seeker initially paid the Agreed Price into the Payment Account.
                  </li>
                  <li className='termsList'>
                    Following the 3 months referred to in this section, and provided there is still no dispute in
                    respect of the Seeker Funds, the Seeker Funds will be credited to the Seeker as Stored Value.
                  </li>
                  <li className='termsList'>
                    If the Service Contract is cancelled and a User who is party to the Service Contract can
                    show that work under a Service Contract was commenced, then the amount of the Agreed Price
                    to be returned to the Seeker will be conditional upon the mediation and dispute process in this agreement.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>STORED VALUE</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>Stored Value :</li>
                </ul>
              </div>
              <div className='termsMainText'>
                (a) can be used by the credited User to pay for any new Services via the Enki Connect Platform;
              </div>
              <div className='termsMainText'>(b) are not refundable or redeemable for cash;</div>
              <div className='termsMainText'>
                (c) cannot be replaced, exchanged or reloaded or transferred to another card or account;
              </div>
              <div className='termsMainText'>
                (d) are valid for 12 months from the date on which that particular Stored Value is applied to
                a User's account, the date of issue or purchase or any expiry date applied by
                Enki Connect (conditional upon any contrary specific jurisdictional legislative requirements);
              </div>
              <div className='termsMainText'>
                (e) if the Stored Value is acquired other than under this Agreement, it may also be conditional
                on compliance with additional, or different, terms and conditions, as specified in relation to Stored
                Value, such as a restriction on when the Stored Value is redeemable (for example only for
                a User's first Service Contract), specify a minimum Services value, or specify a maximum credit
                or discount value; and
              </div>
              <div className='termsMainText'>
                (f) must not be reproduced, copied, distributed, or published directly or indirectly in any form or
                by any means for use by an entity other than the credited User,
                or stored in a data retrieval system, without Enki Connect's prior written permission.
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    The User credited with a Stored Value is solely responsible for the security of any Stored Value.
                    Save for the Non-Excludable Conditions, Enki Connect will have no liability for any loss or damage
                    to the Stored Value and does not have any obligation to replace Stored Value.
                  </li>
                  <li className='termsList'>
                    Enki Connect will not accept, and may refuse or cancel, any Stored Value, which it reasonably determines
                    in its discretion, have been used in breach of this Agreement or have been forged, tampered with, or
                    are otherwise fraudulent and Enki Connect reserves the right to refer any suspected fraudulent activity
                    to relevant law enforcement authorities. In particular, Stored Value, such as promotional coupons, vouchers
                    or codes distributed or circulated without our approval, for example on an internet message board or on a
                    "bargains" Website and Application, are not valid for use and may be refused or cancelled.
                  </li>
                  <li className='termsList'>
                    Enki Connect is entitled to any value on Stored Value which is not redeemed before the Stored Value
                    expires or is cancelled by Enki Connect.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>PAYMENT FACILITY</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Enki Connect uses a Payment Advisor to operate the Payment Account,
                    being the payment service Stripe and Payoneer.
                  </li>
                  <li className='termsList'>
                    In so far as it is relevant to the provision of the Payment Account, the terms at
                    &nbsp;<a href='https://stripe.com/ssa/'>https://stripe.com/ssa/ </a> are incorporated into
                    this Agreement and will prevail over this Agreement to the
                    extent of any inconsistency in relation to the provision of the Payment Account.
                  </li>
                  <li className='termsList'>
                    If Enki Connect changes its Payment Advisor. You may be asked to agree
                    to any further additional terms with those Advisors.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>MODIFICATIONS TO THE AGREEMENT</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Enki Connect may modify this Agreement or the Policies (and update the Enki Connect
                    pages on which they are displayed) from time to time. Enki Connect will send notification
                    of such modifications to Your Enki Connect account or advise You the next time You login.
                  </li>
                  <li className='termsList'>
                    When You actively agree to amended terms (for example, by clicking a button saying
                    "I accept") or use the Enki Connect Platform in any manner, including engaging in any acts in connection
                    with a Service Contract, the amended terms will be effective immediately.
                  </li>
                  <li className='termsList'>
                    If You do not agree with any changes to this Agreement (or any of our Policies),
                    You must either terminate your account or You must notify Enki Connect who will terminate
                    Your Enki Connect account, and stop using the Enki Connect Service.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>NO AGENCY</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    No agency, partnership, joint venture, employee-employer or other similar relationship is
                    created by this Agreement. In particular You have no authority to bind Enki Connect, its
                    related entities or affiliates in any way whatsoever. Enki Connect confirms that all
                    Third-Party Services that may be promoted on the Enki Connect Platform are provided solely
                    by such Third-Party Service Advisors. To the extent permitted by law, Enki Connect specifically
                    disclaims all liability for any loss or damage incurred by You in any
                    manner due to the performance or non-performance of such Third-Party Service.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>MEDIATION AND DISPUTE RESOLUTION</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Enki Connect encourages You to try and resolve disputes (including claims for returns or
                    refunds) with other Users directly. Accordingly, You acknowledge and agree that Enki Connect may,
                    in its absolute discretion, provide Your information as
                    it decides is suitable to other parties involved in the dispute.
                  </li>
                  <li className='termsList'>
                    If a dispute arises with another User, You must co-operate with the other User and make
                    a genuine attempt to resolve the dispute.
                  </li>
                  <li className='termsList'>
                    Enki Connect may elect to assist Users resolve disputes. Any User may refer a dispute
                    to Enki Connect. You must co-operate with any investigation undertaken by Enki Connect.
                    Enki Connect reserves the right to make a final determination (acting reasonably) based on
                    the information supplied by the Users and direct the Payment Advisor to make payment accordingly. You may raise your
                    dispute with the other User or Enki Connect's determination in an applicable court or tribunal.
                  </li>
                  <li className='termsList'>
                    Enki Connect has the right to hold any Agreed Price that is the subject of a dispute
                    in the Payment Account, until the dispute has been resolved.
                  </li>
                  <li className='termsList'>
                    Enki Connect may provide access to a Third-Party Dispute Service. If such a service is
                    provided, either party may request the other party to submit to the Third Party Dispute Service
                    if the parties have failed to resolve the dispute directly. Terms and conditions for the Third
                    Party Dispute Service will be available on request. The Third Party Dispute Service is a
                    Third Party Service and Users are responsible for paying any costs associated with the Third Party Dispute
                    Service in accordance with the Third Party Dispute Service terms and conditions.
                  </li>
                  <li className='termsList'>
                    Disputes with any Third Party Service Advisor must proceed pursuant to any dispute resolution process set out in the
                    terms of service of the Third Party Service Advisor.
                  </li>
                  <li className='termsList'>
                    If Enki Connect provides information about other Users to You for the purposes of resolving
                    disputes under this clause, You acknowledge and agree that such information will be used only
                    for the purpose of resolving the dispute (and no other purpose) and that you will be responsible
                    and liable to Enki Connect for any costs, losses or liabilities incurred by Enki Connect in relation to any claims
                    relating to any other use of information not permitted by this Agreement.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>TERMINATION</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Either You or Enki Connect may terminate your account and this Agreement at any time for any reason.
                  </li>
                  <li className='termsList'>
                    Termination of this Agreement does not affect any Service Contract that has been formed between Enki Connect Users.
                  </li>
                  <li className='termsList'>
                    If Your account or this Agreement are terminated for any reason then You may not without
                    Enki Connect's consent (in its absolute discretion) create any further accounts
                    with Enki Connect and we may terminate any other accounts You operate.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>The exclusions and limitations of liability shall be as follows:</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    Except for liability in relation to breach of Non-excludable Condition, to the extent permitted by law,
                    Enki Connect specifically disclaims all liability for any loss or damage (actual, special, direct,
                    indirect and consequential) of every kind and nature, known and unknown, suspected and unsuspected,
                    disclosed and undisclosed (including, without limitation, loss or damage relating to any inaccuracy of
                    information provided, or the lack of fitness for purpose of any goods or service supplied),
                    arising out of or in any way connected with any transaction between Advisors and Seekers.
                  </li>
                  <li className='termsList'>
                    Except for liability in relation to a breach of any Non-excludable Condition, to the extent
                    permitted by law, Enki Connect specifically disclaims all liability for any loss or damage
                    (actual, special, direct, indirect and consequential) of every kind and nature, known and unknown,
                    suspected and unsuspected, disclosed and undisclosed (including, without limitation, loss or damage
                    relating to any inaccuracy of information provided, or the lack of fitness for purpose of any goods
                    or service supplied), arising out of or in any way connected with any transaction between You and any Third Party
                    Service who may be included from time to time on the Enki Connect Platform.
                  </li>
                  <li className='termsList'>
                    Except for liability in relation to a breach of any Non-excludable Condition, and to the extent
                    permitted by law, Enki Connect is not liable for any Consequential
                    Loss arising out of or in any way connected with the Enki Connect Services.
                  </li>
                  <li className='termsList'>
                    Except for liability in relation to a breach of any Non-excludable Condition, Enki Connect's
                    liability to any User of the Enki Connect Service is limited to the total amount of payment
                    made by that a User to Enki Connect during the twelve-month period prior to any
                    incident causing liability of Enki Connect, or AUD$50.00, whichever is greater.
                  </li>
                  <li className='termsList'>
                    Enki Connect's liability to You for a breach of any Non-excludable Condition
                    (other than a Non-excludable Condition that by law cannot be limited) is limited, at our
                    option to any one of resupplying, replacing or repairing, or paying the cost of resupplying,
                    replacing or repairing goods in respect of which the breach occurred, or supplying again or paying the cost of
                    supplying again, services in respect of which the breach occurred.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>INTELLECTUAL PROPERTY</span>
              </div>
              <div className='termsMainText'>
                Unless expressly provided for in these Terms (or separately agreed between us in writing), Your
                use of this Website and Application or Our Products or Services do not transfer the ownership or
                grant any right or title in or to any of Our IP to You or any third party. You agree and acknowledge that:
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>You agree and acknowledge that:</span>
              </div>
              <div className='termsMainText'>
                <ul className='termsListContainerDisc'>
                  <li className='termsList'>
                    We retain all right, title and interest in and to the Our IP and You agree to not attack,
                    dispute or contest the validity, or the ownership, of Our IP; and
                  </li>
                  <li className='termsList'>
                    No ownership rights in any of Our IP are vested or created by the limited rights of use granted to You under these
                    Terms and that all use of Our IP under these Terms, continues for Our benefit.
                  </li>
                </ul>
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>PRIVACY AND COMMUNICATION</span>
              </div>
              <div className='termsMainText'>
                By using the Website and Application, You agree to abide by and comply with Our Privacy Statement located
                at <a href='https://www.enkiconnect.co/privacy'>https://www.enkiconnect.co/privacy</a>.
                You agree that We can send You information relating to Our Products and Services by using
                electronic messages or other means. You may unsubscribe from the electronic messaging services at
                any time by emailing us at <a href="mailto:support@enkiconnect.co">support@enkiconnect.co</a>.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>NO WARRANTY/DISCLAIMER</span>
              </div>
              <div className='termsMainText'>
                To the maximum extent permitted by law, We expressly disclaim and exclude all representations, warranties,
                conditions and guarantees, including (without limitation) in respect of quality, merchantability, fitness for
                purpose, condition, description, manufacture, design or performance whether express, implied by common law,
                law merchant, trade usage, custom or otherwise or statutory in relation to the Website and Application.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>You acknowledge that:</span>
              </div>
              <div className='termsMainText'>
                • Your use of the Website and Application and Application is at Your sole risk;
              </div>
              <div className='termsMainText'>
                • the Website and Application and Application are provided “as is” and “with all faults”; and
              </div>
              <div className='termsMainText'>
                • The Website and Application and Application may not be secure, timely,
                uninterrupted, error-free or otherwise reliable;
              </div>
              <div className='termsMainText'>
                • We may cease to make available any of the Website and Application and Application content;
              </div>
              <div className='termsMainText'>
                • the transmission of information via the internet is not secure and We cannot guarantee the
                security of Your data in transmission to or from our Website and Application and Application.
              </div>
              <div className='termsMainText termsExtra'>
                <span className='termsBold'>LINKED SITES</span>
              </div>
              <div className='termsMainText'>
                This Website and Application may contain links to other Websites and Applications of which We
                do not have control and are not governed by their Terms or their policies. Any link to other
                Websites and Applications is not an endorsement of those Websites or Applications by Us and We are not
                responsible for the content, accuracy and/or information on those Website and Applications.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>INDEMNITY </span>
              </div>
              <div className='termsMainText'>
                You agree to indemnify us against all liabilities, costs (including any and all solicitors full
                costs whether that be on a standard or indemnity basis), losses, claims, expenses and demands
                incurred by us which arise from or in connection with your access or use of the Website and/or
                Application, including but not limited to any breach by You of warranties under these Terms, and from any third
                party claims arising out of or incidental to Your use of this Website and Application.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>LIMITATION OF LIABILITY </span>
              </div>
              <div className='termsMainText'>
                Despite anything else contained in these Terms, any liability to You by Us in respect
                of anything arising from or concerning these Terms or the Website and Application or any of
                the Products or Services, whether arising in tort (including negligence),
                contract, breach of statutory duty, equity or otherwise arising from any relationship with You (
                <span className='termsBold'>Our liability</span>) is excluded to the fullest extent permitted by law.
              </div>
              <div className='termsMainText'>
                To the extent that Our liability cannot be excluded by law, or to the extent that the exclusion of
                Our liability would render these Terms unenforceable, You agree that the maximum amount that You will
                claim against Us (in total) and the maximum amount that We (in total) are liable to You for is one
                Australian dollar ($1.00) or the next largest amount that would be needed to render these Terms
                (including these exclusion and limitation provisions) enforceable for Our benefit.
              </div>
              <div className='termsMainText'>
                Despite anything else contained in these Terms, You agree that We are not liable to You (or to anyone else)
                for any failure or delay in the performance of Our obligations under these Terms to the extent that the
                failure or delay is caused, directly or indirectly, by an event outside Our reasonable control.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>GENERAL PROVISIONS</span>
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Severability: </span>
                If any part or provision of these Terms are held to be invalid, illegal or unenforceable that
                part or provision will be deemed deleted from these Terms and the remainder of these Terms will continue to apply.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Relationship: </span>These Terms do not create any relationship of partnership,
                agency, employment or joint venture between You and Us.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>No waiver: </span>
                Any failure or delay by either You or Us in exercising (or in partially exercising) any right,
                power or remedy arising from a breach of these Terms (Right) does not operate as a waiver
                of that Right unless that waiver is provided in writing and signed by the party
                granting the waiver. The existence of any Right of Ours expressly set out in these
                Terms, or the exercise of such, does not limit or prejudice any other rights, powers or
                remedies available to Us in contract, at law or in equity, including any rights, powers or
                remedies that would be available to Us if the right, power, or remedy was not set out in these Terms.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Assignment: </span>
                You may not assign or transfer Your rights or obligations under these Terms without Our prior
                written consent.  We may assign, transfer or novate any of Our rights and obligations under
                these Terms without Your consent.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Australian law: </span>
                These Terms shall be interpreted in accordance with, and governed by, the laws of New South Wales,
                or where application in the federal jurisdiction of Australia. Your Use of this Website and Application
                and the supply of any Products and/or Services to You by Us and any other matter arising from these Terms
                are subject to the laws of Australia.  You agree that any dispute arising from or relating to these
                Terms is governed by the exclusive jurisdiction of the courts of Australia.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Entire Agreement: </span>
                Unless We otherwise agree in writing, these Terms constitute the entire agreement between Us and You
                in relation to their subject matter. If you are a Member subject to a License Agreement with Us,
                if the terms of that agreement conflict with these Terms, the provisions of that agreement prevail.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Your Rights: </span>
                The Website and Application’s contents have not been prepared by taking into account the particular
                situation or needs of any individual users.  Other than Your rights under the Australian Consumer Law.
              </div>
              <div className='termsMainText'>
                <span className='termsBold'>Contact: </span>
                If You have any questions or concerns in relation to the Website and Application, related services
                or terms and conditions, please contact us via the “Contact Us” link provided on the Website and Application.
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Terms
