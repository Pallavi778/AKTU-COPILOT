import React, { useEffect, useState } from "react";
import API from "../services/api";

function Reviews() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [totalStudents, setTotalStudents] = useState(0);
    const [averageRating, setAverageRating] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeedback = async () => {
            try {
                const response = await API.get('/feedback');

                setFeedbacks(response.data.feedbacks);
                setTotalStudents(response.data.totalStudents);
                setAverageRating(response.data.averageRating);
            }
            catch (error) {
                console.error("Error fetching feedback:", error);
            }
            finally {
                setLoading(false);
            }
        };

        fetchFeedback();
    }, []);

    const glassCard = {
        background: "rgba(255, 255, 255, 0.07)",
        backdropFilter: "blur(15px)",
        WebkitBackdropFilter: "blur(15px)",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        borderRadius: "18px",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)"
    };

    return (
        <div style={{
            width: "100%",
            padding: "35px 25px",
            color: "white",
            boxSizing: "border-box"
        }}>

            {/* Page Heading */}
            <div style={{
                textAlign: "center",
                marginBottom: "35px"
            }}>
                <h1 style={{
                    fontSize: "32px",
                    fontWeight: "700",
                    marginBottom: "10px"
                }}>
                    Student Reviews
                </h1>

                <p style={{
                    color: "#b8c1d1",
                    fontSize: "15px"
                }}>
                    See what students think about AKTU Copilot.
                </p>
            </div>

            {/* Statistics Section */}
            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "25px",
                flexWrap: "wrap",
                marginBottom: "45px"
            }}>

                <div style={{
                    ...glassCard,
                    padding: "25px 40px",
                    textAlign: "center",
                    minWidth: "220px"
                }}>
                    <h2 style={{
                        fontSize: "30px",
                        fontWeight: "700",
                        color: "#60a5fa",
                        margin: "0 0 8px"
                    }}>
                        {totalStudents}+
                    </h2>

                    <p style={{
                        color: "#cbd5e1",
                        margin: 0
                    }}>
                        Trusted by Students
                    </p>
                </div>

                <div style={{
                    ...glassCard,
                    padding: "25px 40px",
                    textAlign: "center",
                    minWidth: "220px"
                }}>
                    <h2 style={{
                        fontSize: "30px",
                        fontWeight: "700",
                        color: "#ffb703",
                        margin: "0 0 8px"
                    }}>
                        {Number(averageRating).toFixed(1)} / 5
                    </h2>

                    <div style={{
                        color: "#ffb703",
                        fontSize: "20px",
                        marginBottom: "5px"
                    }}>
                        ⭐⭐⭐⭐⭐
                    </div>

                    <p style={{
                        color: "#cbd5e1",
                        margin: 0
                    }}>
                        Average Student Rating
                    </p>
                </div>

            </div>

            {/* Reviews Section */}
            <h2 style={{
                fontSize: "23px",
                fontWeight: "600",
                marginBottom: "22px"
            }}>
                What Students Say
            </h2>

            {loading ? (
                <p style={{ textAlign: "center", color: "#cbd5e1" }}>
                    Loading reviews...
                </p>
            ) : feedbacks.length === 0 ? (
                <div style={{
                    ...glassCard,
                    padding: "35px",
                    textAlign: "center",
                    color: "#cbd5e1"
                }}>
                    No reviews available yet. Be the first to share your experience!
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "22px"
                }}>

                    {feedbacks.map((feedback) => (
                        <div key={feedback._id} style={{
                            ...glassCard,
                            padding: "25px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "13px",
                            transition: "transform 0.2s ease"
                        }}>

                            {/* Student Name */}
                            <h3 style={{
                                fontSize: "18px",
                                fontWeight: "600",
                                margin: 0,
                                color: "#ffffff"
                            }}>
                                {feedback.name}
                            </h3>

                            {/* Star Rating */}
                            <div style={{
                                fontSize: "20px",
                                letterSpacing: "3px"
                            }}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <span key={star} style={{
                                        color: star <= feedback.rating
                                            ? "#ffb703"
                                            : "#64748b"
                                    }}>
                                        ★
                                    </span>
                                ))}
                            </div>

                            {/* Feedback Description */}
                            <p style={{
                                color: "#d1d5db",
                                fontSize: "15px",
                                lineHeight: "1.7",
                                margin: 0,
                                overflowWrap: "anywhere"
                            }}>
                                {feedback.description}
                            </p>

                            {/* Submission Date */}
                            <p style={{
                                color: "#94a3b8",
                                fontSize: "12px",
                                margin: "auto 0 0",
                                paddingTop: "12px",
                                borderTop: "1px solid rgba(255,255,255,0.12)"
                            }}>
                                {new Date(feedback.createdAt).toLocaleDateString()}
                            </p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Reviews;