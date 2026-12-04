import './AchvCard.css';

export default function AchvCard({ achievements, onToggle }) {
  const listAchvs = achievements.map((achv) => (
    <li key={achv.id} className="achvCard">
      <input type="checkbox" checked={achv.unlocked} onChange={()=>onToggle(achv.id)} />
      <div>
        <h3>{achv.title}</h3>
        <span>[{achv.tag.join(', ')}]</span>
        <p>{achv.description}</p>
        <small>Guía: {achv.guide}</small>
      </div>
    </li>
  ));

  return (
    <>
      <h2>Logros</h2>
      <ul>{listAchvs}</ul>
    </>
  );
}