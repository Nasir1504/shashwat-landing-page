import VideoComponent from "../../components/VideoComponent";

const VIDEO_DATA = [
    { videoURL: "" },
    { videoURL: "" },
    { videoURL: "" },
    { videoURL: "" },

]
const VideoCaraousel = () => {
    return (
        <div className='w-full h-screen flex flex-col'>
            <div className="w-full h-[40%] max-xs:h-[40%] flex flex-col justify-center px-[2%]">
                <h3 className="flex flex-col justify-center leading-[2.5vw] max-xs:leading-[10vw]">
                    <span className="text-[2.5vw] max-xs:text-[9vw] font-bold text-text4">Real Students.</span>
                    <span className="text-[2.5vw] max-xs:text-[9vw] font-bold text-text5">Real Journey.</span>
                    <p className="text-[1.12vw] max-xs:text-[5vw] max-xs:mt-[5vw] mt-[1vw]">From Classroom to Confidence</p>
                </h3>
            </div>
            <div className="flex w-full h-[65%] gap-[5%] max-xs:h-[70%] justify-between max-xs:gap-[10%] max-xs:px-[15%] items-center px-[2%] overflow-x-scroll overflow-y-hidden">
                {VIDEO_DATA.map((item, i) => {
                    return (
                        <div
                            key={i}
                            className="w-[20vw] shrink-0 h-[28vw] max-xs:w-[65vw] max-xs:h-[95%] bg-bg3 max-xs:rounded-[5vw] shadow-[2px_2px_4px_rgba(0,0,0,0.2)] border border-[#00000040]"
                        >
                            <VideoComponent

                                src=""
                                poster=""
                                className=""
                                autoPlay={true}
                                isMuteIcon={true}
                            />
                        </div>)
                })}
            </div>


        </div>
    );
}

export default VideoCaraousel;
