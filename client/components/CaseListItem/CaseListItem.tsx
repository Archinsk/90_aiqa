import SpotlightCard from "../ReactBits/SpotlightCard/SpotlightCard";
import "./CaseListItem.css";
export const CaseListItem = () => {
  return (
    <SpotlightCard
      className="custom-spotlight-card"
      spotlightColor="rgba(192, 0, 255, 0.5)"
    >
      <div className="case-list-item">Case-list-item 01</div>
    </SpotlightCard>
  );
};
