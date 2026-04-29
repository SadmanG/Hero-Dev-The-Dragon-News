import React from 'react';
import Marquee from 'react-fast-marquee';

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 py-4 px-2 container mx-auto'>
            <button className='btn bg-red-700 text-white'>Latest</button>
            <Marquee pauseOnHover={true} speed={100}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos placeat neque quam itaque. Non nemo quas officiis tempora! Soluta deleniti repellat, adipisci tempora consequuntur provident! Consectetur aperiam repellat iure deserunt.
            </Marquee>
        </div>
    );
};

export default BreakingNews;