import TopSection from "./Top-Section/TopSection";
import ComprehensiveSupport from "./Comprehensive-Support/ComprehensiveSupport";
import WhyGermany from "./Why-Germany/WhyGermany";
import VideoCaraousel from "./VideoCaraousel";
import SetsApart from "./SetsApart";
import FAQ from "./FAQ/FAQ";
import GetStarted from "./Get-Started/GetStarted";

const LandingPage = ({ query }) => {
    return (
        <div>
            <TopSection query={query} />
            <ComprehensiveSupport query={query} />
            <VideoCaraousel />
            <div className="h-[15vh]"/>
            <SetsApart />
            <WhyGermany query={query} />
            <FAQ query={query} />
            <GetStarted query={query} />
        </div>
    );
}

export default LandingPage;
