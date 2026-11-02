import React, { useState } from "react";
import API from '../services/api';
function Feedback() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [rating, setRating] = useState(0);
    const [loading, setLoading] = useState(false);
     async function handlesubmit(e) {
    e.preventDefault();
    if (rating === 0) {
    alert("Please select a rating!");
    return;
}
    setLoading(true);
    try {
     const response = await API.post('/feedback', {
            name: name,
            description: description,
            rating: rating
        });

        console.log(response.data);
        alert("Feedback submitted successfully!");
        setName("");
        setDescription("");
        setRating(0);
    }
    catch (error) {
        console.error("Feedback submission failed:", error);
    }
    finally {
        setLoading(false);
    }
}
    return (
    <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "50px 20px",
        width: "100%"
    }}>

        <form
            onSubmit={handlesubmit}
            style={{
                width: "100%",
                maxWidth: "550px",
                padding: "35px",
                borderRadius: "18px",
                background: "rgba(255, 255, 255, 0.07)",
                backdropFilter: "blur(15px)",
                WebkitBackdropFilter: "blur(15px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)"
            }}
        >

            <h2 style={{
                textAlign: "center",
                fontSize: "28px",
                marginBottom: "10px",
                color: "white"
            }}>
                We Value Your Feedback
            </h2>

            <p style={{
                textAlign: "center",
                color: "#b8b8c5",
                fontSize: "14px",
                marginBottom: "30px"
            }}>
                Your feedback helps us make AKTU Copilot better.
            </p>

            <div style={{ marginBottom: "22px" }}>
                <label style={{
                    display: "block",
                    color: "white",
                    marginBottom: "10px"
                }}>
                    Your Name
                </label>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "13px",
                        borderRadius: "8px",
                        border: "1px solid rgba(255,255,255,0.2)",
                        background: "rgba(255,255,255,0.08)",
                        color: "white",
                        outline: "none",
                        boxSizing: "border-box"
                    }}
                />
            </div>

            <div style={{ marginBottom: "22px" }}>
                <label style={{
                    display: "block",
                    color: "white",
                    marginBottom: "10px"
                }}>
                    Describe Your Experience
                </label>

                <textarea
                    placeholder="Share your feedback and suggestions..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="5"
                    style={{
                        width: "100%",
                        padding: "13px",
                        borderRadius: "8px",
                        border: "1px solid rgba(255,255,255,0.2)",
                        background: "rgba(255,255,255,0.08)",
                        color: "white",
                        outline: "none",
                        resize: "vertical",
                        boxSizing: "border-box"
                    }}
                />
            </div>

            <div style={{ marginBottom: "25px" }}>
                <label style={{
                    display: "block",
                    color: "white",
                    marginBottom: "12px"
                }}>
                    Rate Your Experience
                </label>

                <div style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "32px",
                    cursor: "pointer"
                }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span
                            key={star}
                            onClick={() => setRating(star)}
                            style={{
                                color: star <= rating ? "#ffb703" : "#777",
                                transition: "0.2s"
                            }}
                        >
                            ★
                        </span>
                    ))}
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                style={{
                    width: "100%",
                    padding: "14px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#6c63ff",
                    color: "white",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer"
                }}
            >
                {loading ? "Submitting..." : "Submit Feedback"}
            </button>

        </form>
    </div>
);
}
export default Feedback;