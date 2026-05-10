import React, { useState } from 'react';
import './Review.css';

const Review = () => {
    // තරු ලකුණු සහ අදහස් තබා ගැනීමට State භාවිතය
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState("");

    // දැනට තියෙන පරණ Review කිහිපයක් (Example data)
    const [reviews, setReviews] = useState([
        { id: 1, name: "Anura Wijesinghe", rating: 5, text: "බණ්ඩාරවෙල ගමන හරිම ලස්සනයි. මේ App එක ගොඩක් උදව් වුණා!" },
        { id: 2, name: "Saman Kumara", rating: 4, text: "Good navigation and helpful tips for travelers." }
    ]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(rating === 0 || comment === "") {
            alert("කරුණාකර තරු ලකුණු සහ ඔබේ අදහස ඇතුළත් කරන්න.");
            return;
        }

        // අලුත් Review එක ලැයිස්තුවට එකතු කිරීම
        const newReview = {
            id: reviews.length + 1,
            name: "Guest User",
            rating: rating,
            text: comment
        };
        setReviews([newReview, ...reviews]);
        setComment("");
        setRating(0);
    };

    return (
        <div className="review-bg">
            <div className="review-container">
                <div className="review-glass-card">
                    <h2>Customer Reviews ⭐</h2>
                    <p>ඔබේ අත්දැකීම් අප සමඟ බෙදාගන්න</p>

                    <form onSubmit={handleSubmit}>
                        {/* Interactive Star Rating */}
                        <div className="star-rating">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    type="button"
                                    key={star}
                                    className={star <= (hover || rating) ? "on" : "off"}
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(rating)}
                                >
                                    <span className="star">&#9733;</span>
                                </button>
                            ))}
                        </div>

                        <textarea 
                            placeholder="ඔබේ අදහස මෙතැන ලියන්න..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />

                        <button type="submit" className="submit-btn">Submit Review</button>
                    </form>

                    <div className="review-divider">Recent Feedback</div>

                    {/* Review Feed - අදහස් පෙන්වන කොටස */}
                    <div className="review-feed">
                        {reviews.map(r => (
                            <div key={r.id} className="review-item">
                                <div className="review-header">
                                    <strong>{r.name}</strong>
                                    <span className="stars-display">
                                        {"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}
                                    </span>
                                </div>
                                <p>{r.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Review;