
import SetApartImg from "../../assets/imgs/set-apart-img.png";
const SetsApart = () => {
    return (
        <div className='w-full h-screen flex max-xs:flex-col overflow-hidden'>
            <div className="w-[50%] max-xs:w-full h-[100%] flex flex-col justify-center items-start gap-[2%] max-xs:gap-[5%] pl-[4%]" >
                <p className="text-[1.2vw] font-medium text-text4 max-xs:text-[3vw]">Getmany Awaits</p>
                <h3
                    className="text-[3vw] max-xs:text-[8vw] font-bold leading-[4vw] max-xs:leading-[9vw]"
                ><span>What Sets</span><br /><span className="text-text4">Shashwat Apart</span></h3>
                <p className="text-[1.4vw] max-xs:text-[2.8vw] pr-[10%]">Germany offers exceptional opportunities for students pursuing Bachelor's and Master's degrees. Whether you’re planning to begin your higher education or advance your career with a postgraduate degree, here’s a detailed overview:</p>
            </div>
            <div className="w-[50%] max-xs:w-full h-[100%] max-xs:h-[72%] max-xs:mb-[-10vw] max-xs:justify-center flex justify-end" >
                <img
                    src={SetApartImg}
                    alt=""
                    className="h-full rounded-tl-[6vw] max-xs:rounded-t-[10vw]"
                    style={{
                        objectFit: "contain"
                    }}
                />
            </div>


        </div>
    );
}

export default SetsApart;
