import "./ChallengeCard.css";

export default function ChallengeCard({
  title,
  difficulty,
  points,
  description,
}) {
  return (
    <article className="article__ch">
      <h3 className="tiitle__ch">{title}</h3>
      <p>Difficulty : {difficulty}</p>
      <p>Points : {points}</p>
      <p>{description}</p>
    </article>
  );
}
