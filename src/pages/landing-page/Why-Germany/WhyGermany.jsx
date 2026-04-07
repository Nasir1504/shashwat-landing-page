import React, { useState } from "react";

//styles
import "./why-germany.scss";

//data
import { WHY_GERMANY_DATA } from "./whyGermanyData";

//imgs
import Icon from "../../../assets/imgs/language-learning/logo-icon.png";
import Icon2 from "../../../assets/imgs/language-learning/logo-icon2.png";


export default function WhyGermany({ query }) {

  return (
    <div className="why-germany-main">
      <section className="top-section">

        <h3 className="flex flex-col">
          <span className="xs:hidden flex flex-col pl-[4%] text-[8vw]"><span className="font-medium leading-[7vw]">Why </span><span className="text-text4 text-[5vw] font-bold">Choose</span></span>

          <span className="text-text4 max-xs:hidden">Why Choose</span>

          <span
            className="img-span xs:hidden"
            style={{
              backgroundImage: `url(${Icon})`,
            }}
          />

          <span
            className="img-span max-xs:hidden"
            style={{
              backgroundImage: `url(${Icon2})`,
            }}
          />

        </h3>

      </section>
      <section className="bottom-section">
        <div className="ellipse" />

        <div className="card-slider ">
          {!query ? (
            <div
              className="slides"

            >
              {WHY_GERMANY_DATA.map((item, i) => {
                return <WGCard key={i} ID={i} ITEM={item} />;
              })}
            </div>
          ) : (
            <div
              className="slides"

            >
              {WHY_GERMANY_DATA.map((item, i) => {
                return <WGCard key={i} ID={i} ITEM={item} />;
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// -------------------------- WG CARD ---------------------------------
const WGCard = ({ ID, ITEM }) => {
  const [cardID, setCardID] = useState(0);

  const formattedNumber = (ID + 1).toString().padStart(2, "0");

  return (
    <div
      className="wg-card-main"
      onMouseOver={() => setCardID(ID + 1)}
      onMouseOut={() => setCardID(0)}
      style={{
        backgroundColor: ID % 2 === 0 ? "#2B2E7C" : "#DDDEFF",
      }}
    >
      <div className="heading-section">
        <img
          src={ITEM.IconImg}
          alt=""
          className="icon-img"
          style={{
            transform:
              cardID === ID + 1 ? "translateY(-10%)" : "translateY(0%)",
          }}
        />
        <p
          className="heading-text"
          style={{
            transform:
              cardID === ID + 1 ? "translateY(-10%)" : "translateY(0%)",
            color: ID % 2 === 0 ? "#ffffff" : "#2B2E7C",
          }}
        >
          <span className="text-span">{ITEM.heading1}</span>
          <br />
          <span className="text-span2">{ITEM.heading2}</span>
        </p>
        <p className="card-no">
          <span
            className="span1"
            style={{
              fillColor: `#000000`,
              strokeWidth: `1px`,
              strokeColor: `#ffffff`,
              WebkitTextFillColor: ID % 2 === 0 ? `#000000` : "#2B2E7C",
              WebkitTextStrokeWidth: `1px`,
              WebkitTextStrokeColor: `#ffffff`,
              opacity: cardID === ID + 1 ? "0.2" : "0.08",
            }}
          >
            {formattedNumber}
          </span>
        </p>
      </div>

      <h3
        style={{
          color: ID % 2 === 0 ? `#2B2E7C` : "#ffffff",
          opacity: cardID === ID + 1 ? "0.2" : "0.12",
        }}
      >
        {ITEM.name}
      </h3>

      <div
        className="frame-sec"
        style={{
          backgroundColor: ID % 2 === 0 ? "#ffffff" : `#2B2E7C`,
        }}
      >
        <div className="inner-frame">
          <img
            src={ITEM.coverImg}
            alt=""
            className="frame-img"
            style={{
              transform: cardID === ID + 1 ? "scale(1.1)" : "scale(1)",
            }}
          />
        </div>
      </div>
    </div>
  );
};
