import React, { useEffect, useState } from 'react'

import { ReactComponent as Rectangle } from '../../icons/Rectangle.svg'
import { ReactComponent as Close } from '../../icons/Close.svg'

import Img1 from '../../images/IMG1.png'
import Img2 from '../../images/IMG2.png'
import Logo from '../../images/Logo.png'

import './intro.css'

const Intro = () => {
  const countdownDate = new Date('May 24, 2022 00:00:00 GMT+10:00').getTime()
  const [{ expired }, setResult] = useState(() => calculateCountdownFromNow(countdownDate))

  useEffect(() => {
    if (expired) return;
    const intervalId = setInterval(() => setResult(calculateCountdownFromNow(countdownDate)), 1000);
    return () => clearInterval(intervalId);
  }, [expired, countdownDate]);

  const [join, setJoin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');

  const [validEmail, setValidEmail] = useState(true);
  const [validNumber, setValidNumber] = useState(true);

  const [popup, setPopup] = useState({ show: false, message: "" });

  const handleJoin = () => setJoin(!join);

  const handleApply = (e) => {
    e.preventDefault();

    const emailRegex = /\S+@\S+\.\S+/;
    const numberRegex = /^[0-9\b]+$/;

    // Validate phone
    if (numberRegex.test(number) && number.length > 5 && number.length < 12) {
      setValidNumber(true);
    } else {
      setValidNumber(false);
      return;
    }

    // Validate email
    if (emailRegex.test(email)) {
      setValidEmail(true);
    } else {
      setValidEmail(false);
      return;
    }

    // All good → show popup
    setPopup({ show: true, message: "Thank you! Your application has been submitted." });

    // Redirect after 2 seconds
    setTimeout(() => {
      setPopup({ show: false, message: "" });
      window.location.href = "/";
    }, 2000);

    // Close form modal
    setJoin(false);
  };

  return (
    <div className='componentFirst'>
      <div className='intro componentSecond'>
        <div className='introLeft SlideLeftAnimation sm-mb-2'>
          <h1>
            <span className='introTextMain'>Powerful </span>and
            <span className='introTextMain'> Personalised </span>
            knowledge sharing platform
          </h1>
          <div className='introLeftText'>
            Lets get live! Discover the new era of learning experiences, Use your skills and interests as keys to
            endless possibilities
          </div>

          <div className='introButtons'>
            <div className='introLeftButton' onClick={handleJoin}>
              Get Started
            </div>
          </div>
        </div>

        <div className='introRight SlideRightAnimation'>
          <div className='introRightWrapper'>
            <div className='introRightBackground'>
              <Rectangle className='introRightBackgroundImage' />
            </div>
            <div className='introRightIcon'>
              <img src={Img1} alt='NFT' className='introLeftImage' />
              <img src={Img2} alt='NFT' className='introRightImage' />
            </div>
          </div>
        </div>
      </div>

      {/* Join Modal */}
      {join && (
        <div className='join'>
          <div className='joinCloseIcon'>
            <Close className='joinClose' onClick={handleJoin} />
          </div>

          <img src={Logo} alt='' />
          <div className='joinHeader'>Join Now</div>
          <div className='joinSubHeader'>Start your learning discover today</div>

          <div className='joinInputContainer'>
            <div className='joinInputText'>Full Name</div>
            <div className='joinInputField'>
              <input
                type='text'
                placeholder='Your name'
                value={name}
                className='joinInput'
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className='joinInputContainer'>
            <div className='joinInputText'>Email</div>
            <div className='joinInputField'>
              <input
                type='email'
                placeholder='Your email address'
                className={validEmail ? 'joinInput' : 'joinInput valid'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className='joinInputContainer'>
            <div className='joinInputText'>Phone Number</div>
            <div className='joinInputField'>
              <input
                type='tel'
                placeholder='Your phone number'
                className={validNumber ? 'joinInput' : 'joinInput valid'}
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>
          </div>

          <div className='joinInputContainer'>
            <div className='joinButton' onClick={handleApply}>
              Apply
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {popup.show && (
        <div className="popup-overlay">
          <div className="popup-box">
            <p>{popup.message}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Intro;

export const calculateCountdownFromNow = (nextDate) => {
  const now = new Date().getTime();
  const distance = new Date(nextDate).getTime() - now;

  if (distance < 0) {
    return {
      expired: true,
      values: { days: 0, hours: 0, minutes: 0, seconds: 0 },
    };
  }

  return {
    expired: false,
    values: {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    },
  };
};
