'use client';

export default function PokemonCard({ name, id, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} width={96} height={96} loading="lazy" />
      <p className="number">#{id}</p>
      <p className="name">{name}</p>
    </div>
  );
}
