import axios from 'axios';
import React, { useState, useEffect } from 'react';

function TestTrial() {
    const [htmlContent, setHtmlContent] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const fetchItems = async () => {
        try {
            const res = await axios.get("http://127.0.0.1:8000/api/getbrand/1");
            console.log("API Response:", res.data.message.trialForHTML);
            setHtmlContent(res.data.message.trialForHTML); 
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

      

        
        </>
    );
}

export default TestTrial;
