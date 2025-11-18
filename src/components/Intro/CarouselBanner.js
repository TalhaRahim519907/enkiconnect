import { useEffect, useState } from 'react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

import bannerImage1 from "../../images/banners/1.png"
import bannerImage2 from "../../images/banners/2.png"
import bannerImage3 from "../../images/banners/3.png"
import bannerImage4 from "../../images/banners/4.png"
import bannerImage5 from "../../images/banners/5.png"
import bannerImage6 from "../../images/banners/6.png"

import mobileBannerImage1 from "../../images/banners/mobile-1.png"
import mobileBannerImage2 from "../../images/banners/mobile-2.png"
import mobileBannerImage3 from "../../images/banners/mobile-3.png"
import mobileBannerImage4 from "../../images/banners/mobile-4.png"
import mobileBannerImage5 from "../../images/banners/mobile-5.png"
import mobileBannerImage6 from "../../images/banners/mobile-6.png"

import Navbar from '../navbar/Navbar';
import './carousel.css'

const bannerImages = [
  { src: bannerImage1, alt: "banner 1", color: '#f6c000' },
  { src: bannerImage2, alt: "banner 2", color: '#ab2955' },
  { src: bannerImage3, alt: "banner 3", color: '#094124' },
  { src: bannerImage4, alt: "banner 4", color: '#721f2d' },
  { src: bannerImage5, alt: "banner 5", color: '#c25d00' },
  { src: bannerImage6, alt: "banner 6", color: '#591b5d' },
];

const mobileBannerImages = [
  { src: mobileBannerImage1, alt: "banner 1", color: '#f6c000' },
  { src: mobileBannerImage2, alt: "banner 2", color: '#ab2955' },
  { src: mobileBannerImage3, alt: "banner 3", color: '#094124' },
  { src: mobileBannerImage4, alt: "banner 4", color: '#721f2d' },
  { src: mobileBannerImage5, alt: "banner 5", color: '#c25d00' },
  { src: mobileBannerImage6, alt: "banner 6", color: '#591b5d' },
];

const CarouselBanner = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [email, setEmail] = useState("");
  const [popup, setPopup] = useState({ show: false, message: "" });

  const updateDimensions = () => setWidth(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // 👉 Popup only (No EmailJS)
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) {
      setPopup({ show: true, message: "Please enter your email address." });
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      setPopup({ show: true, message: "Please enter a valid email address." });
      return;
    }

    setPopup({ show: true, message: "Thank you! You have subscribed." });
    setEmail("");
  };

  return (
    <>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        navigation={false}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 20000,
          disableOnInteraction: true,
        }}
        spaceBetween={50}
        style={{ width: "100%" }}
      >
        {width < 768
          ? mobileBannerImages.map(banner => (
              <SwiperSlide key={banner.src}>
                <Navbar bgColor={banner.color} />
                <div className="imageContainer">
                  <img width="100%" src={banner.src} alt={banner.alt} />

                  <table>
                    <tbody>
                      <tr className="subscribe">
                        <td>
                          <input
                            type="email"
                            className="subscribeTd subscribeInput"
                            placeholder="Your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </td>
                        <td>
                          <button
                            className="subscribeTd subscribeButton"
                            onClick={handleSubscribe}
                          >
                            Subscribe
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </SwiperSlide>
            ))
          : bannerImages.map(banner => (
              <SwiperSlide key={banner.src}>
                <Navbar bgColor={banner.color} />
                <div className="imageContainer">
                  <img width="100%" src={banner.src} alt={banner.alt} />

                  <table>
                    <tbody>
                      <tr className="subscribe">
                        <td>
                          <input
                            type="email"
                            name="email"
                            className="subscribeTd subscribeInput"
                            placeholder="Your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </td>

                        <td>
                          <button
                            className="subscribeTd subscribeButton"
                            onClick={handleSubscribe}
                          >
                            Subscribe
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </SwiperSlide>
            ))}
      </Swiper>

      {/* Popup */}
      {popup.show && (
        <div className="popup-overlay">
          <div className="popup-box">
            <p>{popup.message}</p>

            <button onClick={() => setPopup({ show: false, message: "" })}>
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CarouselBanner;
