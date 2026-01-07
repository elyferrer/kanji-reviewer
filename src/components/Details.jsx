export default function Details ({details, setIsOpen}) {
    let kanji = details.kanji;
    let kun_readings = details.kun_readings;
    let on_readings = details.on_readings;
    let meanings = details.meanings;
    let notes = details.notes;

    return (
        <div className="absolute top-0 left-0 bg-white h-screen w-full bg-red-100">
            <button className="text-5xl absolute top-0 right-2" onClick={ () => setIsOpen(false) }>&#x00D7;</button>
            <div className="w-full text-center mt-10 p-5">
                <h1 className="text-8xl font-bold">{ kanji }</h1>
            </div>

            <div className="px-6 pt-3">
                <h2 className="text-lg">Kun readings:</h2>
            
                <ul className=" list-disc px-4">
                    {
                        kun_readings.length > 0 ? kun_readings.map((item, index) => (
                            <li key={index}>{ item }</li>
                        )) : <span className="text-gray-500">Not available</span>
                    }
                </ul>
            </div>

            <div className="px-6 pt-3">
                <h2 className="text-lg">Onyomi readings:</h2>
            
                <ul className="list-disc px-4">
                    {
                        on_readings.length > 0 ? on_readings.map((item, index) => (
                            <li key={index}>{ item }</li>
                        )) : <span className="text-gray-500">Not available</span>
                    }
                </ul>
            </div>

            <div className="px-6 pt-3">
                <h2 className="text-lg">Meanings:</h2>
            
                <ul className="list-disc px-4">
                    {
                        meanings.length > 0 ? meanings.map((item, index) => (
                            <li key={index}>{ item }</li>
                        )) : <span className="text-gray-500">Not available</span>
                    }
                </ul>
            </div>

            <div className="px-6 pt-3">
                <h2 className="text-lg">Notes:</h2>
            
                <ul className="list-disc px-4">
                    {
                        notes.length > 0 ? notes.map((item, index) => (
                            <li key={index}>{ item }</li>
                        )) : <span className="text-gray-500">Not available</span>
                    }
                </ul>
            </div>
            
        </div>
    );
}