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
            <div className="w-full h-[40%] flex flex-col justify-center px-[2%]">
                <h3 className="flex flex-col justify-center leading-[2.5vw] max-xs:leading-[10vw]">
                    <span className="text-[2.5vw] max-xs:text-[9vw] font-bold text-text4">Real Students.</span>
                    <span className="text-[2.5vw] max-xs:text-[9vw] font-bold text-text5">Real Journey.</span>
                    <p className="text-[1.12vw] max-xs:text-[5vw] max-xs:mt-[5vw] mt-[1vw]">From Classroom to Confidence</p>
                </h3>
            </div>
            <div className="flex w-full h-[60%] justify-between max-xs:gap-[5%] items-center px-[2%] overflow-x-scroll">
                {VIDEO_DATA.map((item, i) => {
                    return (
                        <div
                            key={i}
                            className="w-[20vw] shrink-0 h-[28vw] max-xs:w-[50vw] max-xs:h-[100vw] bg-bg3 rounded-[2vw]"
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
