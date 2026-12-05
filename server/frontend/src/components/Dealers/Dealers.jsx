import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useResource } from '../../api.js';

export default function Dealers({ username }) {
  const [params, setParams] = useSearchParams();
  const filter = params.get('state') ?? '';
  const { data, error } = useResource('get_dealers');
  const dealers = data?.dealers ?? [];
  const states = [...new Set(dealers.map((dealer) => dealer.state))].sort();
  const results = filter ? dealers.filter((dealer) => dealer.state === filter) : dealers;

  return (
    <>
      <section className="showroom-hero">
        <div>
          <h1>Find your dealership</h1>
          <p>Explore our locations across the United States and read reviews from local drivers.</p>
        </div>
        <img src="/static/site/showroom.webp" alt="Cars parked outside a glass dealership showroom" />
      </section>
      <section aria-labelledby="locations-title">
        <div className="listing-head">
          <h2 id="locations-title">Dealer locations</h2>
          <label htmlFor="state">Filter by State
            <select id="state" value={filter} onChange={(event) => {
              setParams(event.target.value ? { state: event.target.value } : {});
            }}>
              <option value="">All states</option>
              {states.map((state) => <option key={state}>{state}</option>)}
            </select>
          </label>
        </div>
        {error && <p role="alert" className="error">{error}</p>}
        {!error && !data && <p role="status">Loading dealers…</p>}
        {data && <p role="status" className="muted">{results.length} dealerships{filter && ' in ' + filter}</p>}
        <ul className="dealer-list">
          {results.map((dealer) => (
            <li key={dealer.id} className="dealer-row">
              <div><h3><Link to={'/dealer/' + dealer.id}>{dealer.full_name}</Link></h3>
                <p>{dealer.address}, {dealer.city}, {dealer.st} {dealer.zip}</p>
              </div>
              <div className="row-actions">
                <Link to={'/dealer/' + dealer.id}>View details</Link>
                {username && <Link className="button small" to={'/dealer/' + dealer.id + '/review'}>Review Dealer</Link>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
