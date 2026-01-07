import axios from 'axios';
import { useState, useEffect } from 'react';
import categories from '../data/category';
import Details from './Details';

const List = () => {
    const [data, setData] = useState([]);
    const [category, setCategory] = useState('all');
    const [selected, setSelected] = useState('');
    const [openDetails, setOpenDetails] = useState(false);

    const updateOpen = (newOpen) => {
        setOpenDetails(newOpen);
    }

    async function loadData() {
        const response = await axios.get(`https://kanjiapi.dev/v1/kanji/${category}`)

        setData(response.data);
    }

    async function getSelectedData(character) {
        const response = await axios.get(`https://kanjiapi.dev/v1/kanji/${character}`);

        // console.log(response);
        setSelected(response.data);

        setOpenDetails(true);
    }

    useEffect(() => {
        loadData();
    }, [data, category]);

    return (
        <div className={`m-auto w-96 bg-blue-500 relative ${openDetails ? 'h-screen overflow-y-hidden' : 'min-h-screen overflow-y-scroll'} `}>
            <select name="category" className="p-3 w-full bg-red-500 text-white font-bold" id="category" onChange={ (e) => setCategory(e.target.value) }>
                <option value="all">All</option>
                { categories.map((category, index) => (
                    <option value={category.value} key={index}>
                        { category.name }
                    </option>
                ))}
            </select>
            
            {
                openDetails && selected ? <Details details={selected} setIsOpen={updateOpen} /> : ''
            }

            <div className='grid grid-cols-3 gap-4 p-3'>
                {
                    data.length > 0 ? data.map((item, index) => (
                        <button key={index} className='bg-white p-10 text-center rounded' onClick={ () => getSelectedData(item) }>
                            { item }
                        </button>
                    )) : ''
                }
            </div>
        </div>
    );
}

export default List;