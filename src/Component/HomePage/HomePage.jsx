
import Friends from '../Friends/Friends';
import Banner from './Banner/Banner';
import SummarySection from './SummarySections/SummarySection';

const HomePage = () => {
    return (
        <div >
            <Banner/>
            <SummarySection/>
            <Friends/>
        </div>
    );
};

export default HomePage;