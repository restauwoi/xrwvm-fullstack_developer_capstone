import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useResource } from '../../api.js';

export default function Dealer({ username }) {
  const { id } = useParams();
  const details = useResource('get_dealer_details/' + id);
  const reviews = useResource('get_dealer_reviews/' + id);
  const dealer = details.data?.dealer;

  return (
    <>
      <Link to="/dealers">All dealerships</Link>
      {details.error && <p className="error" role="alert">{details.error}</p>}
      {dealer && <section className="listing-head dealer-heading">
        <div><h1>{dealer.full_name}</h1><p>{dealer.address}, {dealer.city}, {dealer.state} {dealer.zip}</p></div>
        {username && <Link className="button" to={'/dealer/' + id + '/review'}>Review Dealer</Link>}
      </section>}
      <section aria-labelledby="review-title">
        <h2 id="review-title">Dealer reviews</h2>
        {reviews.error && <p className="error" role="alert">{reviews.error}</p>}
        {!reviews.data && !reviews.error && <p role="status">Loading reviews…</p>}
        {reviews.data?.reviews.length === 0 && <p>No reviews yet.</p>}
        <div className="review-list">
          {reviews.data?.reviews.map((review) => (
            <article key={review.id} className="panel review">
              <div className="listing-head"><h3>{review.name}</h3>
                {review.sentiment && <span className="sentiment">{review.sentiment}</span>}
              </div>
              <p>{review.review}</p>
              {review.purchase && <p className="muted">{review.car_year} {review.car_make} {review.car_model} · Purchased {review.purchase_date}</p>}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
