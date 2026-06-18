import { useLocation } from "react-router-dom";
import ResultCard from "./ResultCard";

export default function ResultsPage() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return (
      <div>
        <h1>No prediction found.</h1>
      </div>
    );
  }

  return <ResultCard result={result} />;
}