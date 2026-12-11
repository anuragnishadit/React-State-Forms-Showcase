import React, { useState } from 'react'

function LikeButton() {
    const [liked, setLiked] = useState(false);

    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Like Button</h2>
                <span className="badge">Toggle UI</span>
            </div>
            <div className="card-body">
                <button
                    type="button"
                    className={`btn btn-like ${liked ? "liked" : ""}`}
                    onClick={() => setLiked(!liked)}
                >
                    {liked ? "❤️ Liked" : "👍 Like"}
                </button>
            </div>
        </section>
    )
}

export default LikeButton
