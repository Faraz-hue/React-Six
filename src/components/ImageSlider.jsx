import { useEffect, useState } from "react";
import {
    BsArrowLeftCircleFill,
    BsArrowRightCircleFill,
} from "react-icons/bs";

export default function ImageSlider({
    url,
    limit = 5,
    page = 1,
}) {
    const [images, setImages] = useState([]);
    const [errorMsg, setErrorMsg] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loading, setLoading] = useState(true);

    function handlePrevious() {
        setCurrentSlide(currentSlide === 0 ? images.length - 1 : currentSlide - 1)
    }
    function handleNext() {
        setCurrentSlide(currentSlide === images.length - 1 ?
            0 : currentSlide + 1
        )
    }
    async function fetchImages(getUrl) {
        try {
            const response = await fetch(
                `${getUrl}?page=${page}&limit=${limit}`
            );

            const data = await response.json();

            if (data) {
                setImages(data);
            }
        } catch (e) {
            setErrorMsg(e.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (url) {
            fetchImages(url);
        }
    }, [url, page, limit]);

    if (loading) {
        return <div>Loading data! Please wait...</div>;
    }

    if (errorMsg) {
        return <div>Error Occurred! {errorMsg}</div>;
    }

    return (
        <div className="container">
            <BsArrowLeftCircleFill
                onClick={handlePrevious}
                className="arrow arrow-left" />

            {images.length > 0 &&
                images.map((imageItem, index) => (
                    <img
                        key={imageItem.id}
                        className={currentSlide === index ? "current-image" : "current-image hide-current-image"}
                        src={imageItem.download_url}
                        alt={`Image ${imageItem.id}`}
                    />
                ))}

            <BsArrowRightCircleFill
                onClick={handleNext}
                className="arrow arrow-right" />

            {images.length > 0 &&
                images.map((_, index) => (
                    <button
                        onClick={() => currentSlide(index)}
                        key={index}
                        className={currentSlide === index ?
                            "current-indicator" : "current-indicator hide-current-indicator"}
                    />
                ))}
        </div>
    );
}