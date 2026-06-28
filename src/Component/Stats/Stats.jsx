import React, { useContext } from 'react';
import { Legend, Pie, PieChart, Tooltip } from 'recharts';
import { FriendsContex } from '../Contex/FriendsProvider';


const Stats = () => {
    const { storedCallFriends, storedTextFriends, storedVideoFriends } = useContext(FriendsContex);
    const data = [
        { name: 'Call', value: storedCallFriends.length, fill: '#0088FE' },
        { name: 'Text', value: storedTextFriends.length, fill: '#FFBB28' },
        { name: 'Video', value: storedVideoFriends.length, fill: '#00C49F' }
    ]
    return (
        <div className='flex justify-center items-center mt-8'>
            <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
                <Pie
                    data={data}
                    innerRadius="80%"
                    outerRadius="100%"
                    // Corner radius is the rounded edge of each pie slice
                    cornerRadius="50%"
                    fill="#8884d8"
                    // padding angle is the gap between each pie slice
                    paddingAngle={5}
                    dataKey="value"
                    isAnimationActive={true}
                />
                <Tooltip />
                <Legend />

            </PieChart>
        </div>
    );
};

export default Stats;