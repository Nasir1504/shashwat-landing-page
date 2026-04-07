//styles
import "./comprehensive-support.scss";

//card data
import { CARD_DATA } from "./cardData";

//imgs
import Circle1 from "../../../assets/imgs/language-learning/circle1.png";
import CircleFrame from "../../../assets/imgs/language-learning/circle-frame.png";
import PersonImg from "../../../assets/imgs/language-learning/person-img.png";
import FrameCard from "../../../assets/imgs/language-learning/card-frame.png";
import logo from "../../../assets/imgs/logo.png";


export default function ComprehensiveSupport({ progress, query }) {

  return (
    <div
      className="relative comprehensive-support-main"
    >

      <section className="relative z-3 top-section">
        {!query ? (
          <h3 className="text-text3">
            Courses
          </h3>
        ) : (
          <h3 className="">
            Courses
          </h3>
        )}
        <p className="sub-heading2 text-[2.5vw] xs:text-center w-full text-text5 max-xs:text-text5">
          Structured <span className="text-text4 font-bold max-xs:text-text4">German Courses</span> Tailored for your Success
        </p>

      </section>

      {!query ? (
        <section
          className="bottom-section overflow-scroll"

        >
          {CARD_DATA.map((item, i) => {
            const formattedNumber = (i + 1).toString().padStart(2, "0");

            return (
              <div className="frame-card-main" key={i}>
                <img src={logo} alt="" className="logo-img" />
                <img src={FrameCard} alt="" className="main-frame" />


                <div className="bottom-part">
                  <ul>
                    <li>{item.details.l1}</li>
                    <li>{item.details.l2}</li>
                    <li>{item.details.l3}</li>
                  </ul>
                </div>
              </div>
            );
          })}
        </section>
      ) : (
        <section
          className="bottom-section"

          style={{
            transform: `translate(0%)`,
          }}
        >
          <div
            className="inner-div"
          >
            {CARD_DATA.map((item, i) => {
              const formattedNumber = (i + 1).toString().padStart(2, "0");

              return (
                <div className="frame-card-main" key={i}>
                  <img src={FrameCard} alt="" className="main-frame" />

                  <div className="bottom-part">
                    <ul>
                      <li>{item.details.l1}</li>
                      <li>{item.details.l2}</li>
                      <li>{item.details.l3}</li>
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
