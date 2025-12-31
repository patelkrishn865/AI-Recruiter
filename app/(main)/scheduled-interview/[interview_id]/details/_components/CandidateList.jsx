import { Button } from "@/components/ui/button";
import moment from "moment";
import React from "react";
import CandidateFeedbackDialog from "./CandidateFeedbackDialog";

function CandidateList({ candidateList }) {

    const getAverageRating = (candidate) => {
        const ratingObj = candidate?.feedback?.feedback?.rating;
      
        if (!ratingObj) return 0;
      
        const values = Object.values(ratingObj);
        const total = values.reduce((sum, val) => sum + val, 0);
      
        return (total / values.length).toFixed(1);
      };      
    
  return (
    <div className="">
      <h2 className="font-bold my-5">Candidates ({candidateList?.length})</h2>
      {candidateList.map((candidate, index) => (
        <div
          key={index}
          className="flex items-center gap-3 justify-between p-5 bg-white rounded-lg"
        >
          <div className="flex items-center gap-5">
            <h2 className="bg-primary p-3 rounded-full px-5 font-bold text-white">
              {candidate.userName[0]}
            </h2>
            <div>
              <h2 className="font-bold">{candidate.userName}</h2>
              <h2 className="text-sm text-gray-500">
                Completed On:{" "}
                {moment(candidate?.created_at).format("MMM DD yyyy")}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-green-600">{getAverageRating(candidate)}/10</h2>
            <CandidateFeedbackDialog candidate={candidate} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default CandidateList;
