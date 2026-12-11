import ChallengeCard from "../challenge_card/ChallengeCard";
import "./ChallengList.css";

export default function ChallengList({ challenges }) {
  return (
    <section className="challeng__list">
      {challenges.map((c) => (
        <ChallengeCard key={c.id} {...c} />
      ))}
    </section>
  );
}
