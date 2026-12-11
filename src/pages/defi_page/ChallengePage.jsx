import ChallengList from "../../components/challeng_list/ChallengList";
import useApi from "../../hooks/useApi";
import "./ChallengePage.css";

export default function ChallengePage() {
  const { data: challenges } = useApi("http://localhost:3001/challenges");
  return (
    <section className="section__challeng">
      <ChallengList challenges={challenges} />
    </section>
  );
}
