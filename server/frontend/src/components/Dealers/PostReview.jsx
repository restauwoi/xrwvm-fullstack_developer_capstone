import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, useResource } from '../../api.js';

export default function PostReview({ username }) {
  const { id } = useParams();
  const dealer = useResource('get_dealer_details/' + id);
  const cars = useResource('get_cars');
  const [purchase, setPurchase] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function post(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setPending(true);
    setError('');
    try {
      await api('add_review', { data: {
        dealership: Number(id), review: values.get('review'), purchase,
        car: purchase ? Number(values.get('car')) : null, purchase_date: values.get('purchase_date'),
      } });
      navigate('/dealer/' + id);
    } catch (error) {
      setError(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="form-page">
      <Link to={'/dealer/' + id}>Back to dealer</Link>
      <h1>Post Review</h1>
      {dealer.data && <p>{dealer.data.dealer.full_name}</p>}
      {dealer.error && <p className="error" role="alert">{dealer.error}</p>}
      {username === undefined ? <p role="status">Checking your session…</p> : !username
        ? <p><Link to="/login">Log in</Link> to post your review.</p>
        : <form className="form panel" onSubmit={post}>
          <label htmlFor="review">Your review
            <textarea id="review" name="review" rows="4" maxLength="2000" required />
          </label>
          <label className="check"><input type="checkbox" checked={purchase}
            onChange={(event) => setPurchase(event.target.checked)} /> I bought a vehicle</label>
          {purchase && <>
            <label htmlFor="car">Vehicle
              <select id="car" name="car" defaultValue="" required>
                <option value="" disabled>Select make, model and year</option>
                {cars.data?.carMakes.map((make) => <optgroup key={make.id} label={make.name}>
                  {make.models.map((model) => <option key={model.id} value={model.id}>
                    {make.name} {model.name} ({model.year})
                  </option>)}
                </optgroup>)}
              </select>
            </label>
            {cars.error && <p className="error" role="alert">{cars.error}</p>}
            <label htmlFor="purchase_date">Purchase date
              <input id="purchase_date" name="purchase_date" type="date" required />
            </label>
          </>}
          {error && <p className="error" role="alert">{error}</p>}
          <button className="button" type="submit" disabled={pending || !dealer.data}>Post Review</button>
        </form>}
    </section>
  );
}
