
//styles
import "./top-section.scss";

//imgs
import Logo from "../../../assets/imgs/logo2.png";
import BluredCircle1 from "../../../assets/imgs/language-learning/blured-circle1.png";

import textVector from "../../../assets/imgs/language-learning/text-vector.png";

export default function TopSection({ query, heroRef }) {
  return (
    <div className="cs-top-section-main p-[1.5%] max-xs:p-[0]">
      <div className="inner-sec rounded-[2vw] ">
        <section className="left-section" ref={heroRef}>
          <img src={BluredCircle1} alt=""
            style={{ objectFit: "contain" }}
            className="absolute w-full max-xs:top-[-100%] top-[-40%] left-[-40%]"

          />

          <img src={BluredCircle1} alt=""
            style={{ objectFit: "contain" }}
            className="absolute w-full max-xs:hidden left-0"

          />

          <img src={Logo} alt=""
            style={{
              objectFit: "contain"
            }}
            className="absolute top-[5%] left-[8%] w-[6vw] max-xs:w-[18vw] max-xs:top-[10%]" />


          <p className="main-heading">
            <span
              className="img-span text-[1.2vw]"
              style={{
                backgroundImage: `url(${textVector})`,
              }}
            />
            top universities affordable education
          </p>
          <h3>
            <span>Export guidance</span> <br />
            <span className="text-text3">for your global dreams</span> <br />

          </h3>
          <div className="w-[88%] h-[2px] mt-[2%] bg-[linear-gradient(89deg,rgba(255,255,255,1)_0%,rgba(80,83,157,1)_100%)]" />


          {!query && (
            <div className="input-field-main">
              <p className=" text-[0.9vw]">Need Expert Guidance</p>

              <button className="rounded-[12px] font-bold">Book Your Demo</button>
            </div>
          )}
        </section>

        <section className="right-section">
          <div className="relative z-1 video-sec w-full h-[70%] bg-bg2 rounded-t-[2vw] rounded-bl-[2vw] shadow-[2vw]"></div>

          <img src={BluredCircle1} alt=""
            style={{ objectFit: "contain" }}
            className="absolute w-full top-[-20%] right-[-20%]"

          />
          <img src={BluredCircle1} alt=""
            style={{ objectFit: "contain" }}
            className="absolute w-full bottom-[-20%] right-[-20%]"

          />
          {query && (
            <div className="input-field-main-mobile">
              <input
                type="text"
                placeholder="Need Expert Guidance"
                className="input-field"
              />
              <button>Book Your Demo</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
