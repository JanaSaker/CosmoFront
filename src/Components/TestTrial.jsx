import axios from 'axios';
import React, { useState, useEffect } from 'react';

function TestTrial() {
    const [htmlContent, setHtmlContent] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const fetchItems = async () => {
        try {
            const res = await axios.get("http://127.0.0.1:8000/api/getbrand/1");
            console.log("API Response:", res.data.message.brandName);
            setHtmlContent(res.data.message.brandName); 
        } catch (error) {
            console.error("Error fetching data:", error);
            setError("Failed to fetch data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <>
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        
        <div>
            <p>Size</p>
            <p>Width: 24 cm</p>
            <p>Height: 20 cm</p>
<p>Depth: 11 cm</p>
        </div>

        
        </>
    );
}

export default TestTrial;
